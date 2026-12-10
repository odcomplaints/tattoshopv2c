// Shrinks the deploy: removes original images from dist/ that the site never
// loads, because every component goes through src/lib/image.ts and gets a
// WebP variant from /opt instead. Runs after `vite build`; public/ is untouched.
//
// Originals that are still requested from outside the app are kept:
//   - favicons (index.html)
//   - every flash on /styles (src/data/tattooStyles.ts) and /flashes/*: the
//     booking reference and the email request link point to the original file
//   - shop product images (Stripe Checkout shows them via their URL, see
//     scripts/sync-stripe-products.ts) — downscaled to MAX_STRIPE_WIDTH
// Files that are not in the image manifest (claims ZIPs, PDFs, email assets,
// SVGs, fonts) are never touched.

import { readFile, rm, stat, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const MAX_STRIPE_WIDTH = 1200

const manifest = JSON.parse(await readFile('src/data/imageManifest.json', 'utf8'))
const shopSource = await readFile('src/data/shop.ts', 'utf8')
// Only the main `image:` of each shop item is sent to Stripe; mood images are not.
const shopImages = new Set([...shopSource.matchAll(/^\s*image:\s*'([^']+)'/gm)].map((match) => match[1]))

const flashSource = await readFile('src/data/tattooStyles.ts', 'utf8')
const flashImages = new Set([...flashSource.matchAll(/src:\s*'([^']+)'/g)].map((match) => decodeURI(match[1])))

const keep = (key) => key.startsWith('/favicon') || key.startsWith('/flashes/') || flashImages.has(key)

let sharp
try {
  sharp = (await import('sharp')).default
} catch {
  console.warn('[prune] sharp unavailable — shop images are kept at full size.')
}

let removed = 0
let shrunk = 0
let savedBytes = 0

for (const key of Object.keys(manifest)) {
  const file = join(DIST, key)
  if (!existsSync(file) || keep(key)) continue
  const before = (await stat(file)).size

  if (!shopImages.has(key)) {
    await rm(file)
    removed++
    savedBytes += before
    continue
  }

  if (!sharp || manifest[key][0] <= MAX_STRIPE_WIDTH) continue
  const image = sharp(file).resize({ width: MAX_STRIPE_WIDTH, withoutEnlargement: true })
  const output = /\.jpe?g$/i.test(key)
    ? await image.jpeg({ quality: 82, mozjpeg: true }).toBuffer()
    : await image.png({ compressionLevel: 9 }).toBuffer()
  if (output.length < before) {
    await writeFile(file, output)
    shrunk++
    savedBytes += before - output.length
  }
}

console.log(
  `[prune] removed ${removed} unused originals, downscaled ${shrunk} shop images — ${(savedBytes / 1048576).toFixed(0)} MB saved.`,
)
