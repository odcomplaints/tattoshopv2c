export type FlashSettings = {
  hidden: string[]
  head: string | null
}

export const flashSettings: FlashSettings = {
  "hidden": [
    "/flashes/flash-13.png",
    "/flashes/flash-14.png",
    "/flashes/flash-15.png",
    "/flashes/flash-31.png",
    "/flashes/flash-32.png",
    "/flashes/flash-30.png",
    "/flashes/tribal__06.png",
    "/flashes/babaaflash.png",
    "/flashes/flash-33.png",
    "/flashes/flash-25.png",
    "/flashes/flash-29.png"
  ],
  "head": "/Neotribals/neotribal-strand.png"
}

export type Flash = {
  id: string
  title: string
  image: string
  style: string
}

export const sigils: Flash[] = [
  { id: 'sigil-veiled', title: 'Veiled', image: '/assets/work/sigil-694106.png', style: 'Sigil' },
  { id: 'sigil-arc', title: 'Arc', image: '/assets/work/sigil-746478.png', style: 'Sigil' },
  { id: 'sigil-cipher', title: 'Cipher', image: '/assets/work/sigil-809830.png', style: 'Sigil' },
  { id: 'sigil-rune', title: 'Rune', image: '/assets/work/sigil-852530.png', style: 'Sigil' },
  { id: 'sigil-mark', title: 'Mark', image: '/assets/work/sigil-892125.png', style: 'Sigil' },
]
