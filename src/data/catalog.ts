// Server-side price source of truth.
//
// The prices a customer is charged MUST come from here, never from the client.
// The frontend (src/data/shop.ts) only holds display copy; the amounts below are
// what actually gets sent to Stripe. Keep the values in sync with shop.ts.
//
// This module is intentionally free of any asset/image imports so it can be
// bundled by both the Vite app and the Cloudflare Pages Functions (functions/).

export type CatalogEntry = {
  /** Product id — matches ShopItem.id in src/data/shop.ts */
  id: string
  /** Display name sent to Stripe as the line item name */
  name: string
  /** Unit price in the smallest currency unit (cents for EUR) */
  priceCents: number
  /** ISO currency code, lowercase */
  currency: string
  /** Whether the item can currently be purchased */
  available: boolean
  /** Number of units in stock. Used to auto-mark items sold-out after purchase. */
  stock: number
}

export const catalog: Record<string, CatalogEntry> = {
  // Print on Demand — no real stock; see src/data/printOnDemand.ts
  'pod-tee-01': { id: 'pod-tee-01', name: 'npm run dev Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  'pod-tee-02': { id: 'pod-tee-02', name: 'Tribal Spirit Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  'pod-tee-03': { id: 'pod-tee-03', name: 'OD Global Eyes Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  'pod-tee-04': { id: 'pod-tee-04', name: 'Burning Eye Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  'pod-tee-05': { id: 'pod-tee-05', name: 'UNC. Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  'pod-tee-06': { id: 'pod-tee-06', name: 'THC Tee', priceCents: 3900, currency: 'eur', available: true, stock: 999 },
  // Digital service — no real stock; see src/data/digitalProducts.ts
  'techno-flyer-video': { id: 'techno-flyer-video', name: 'Techno Flyer (Video)', priceCents: 5000, currency: 'eur', available: true, stock: 999 },
  'cartier-brille': { id: 'cartier-brille', name: 'Cartier Brille', priceCents: 87000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-glow': { id: 'bape-shark-glow', name: 'Bape Shark Glow in the Dark', priceCents: 44000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-lila': { id: 'bape-shark-lila', name: 'Bape Shark Hoodie Lila', priceCents: 45000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-mickey': { id: 'bape-shark-mickey', name: 'Bape Shark × Mickey Mouse', priceCents: 62000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-multicamo': { id: 'bape-shark-multicamo', name: 'Bape Shark Multi-Camo', priceCents: 47000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-pink': { id: 'bape-shark-pink', name: 'Bape Shark Hoodie Pink', priceCents: 45000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-rot': { id: 'bape-shark-rot', name: 'Bape Shark Hoodie Rot', priceCents: 42000, currency: 'eur', available: true, stock: 1 },
  'supreme-sweatjacke': { id: 'supreme-sweatjacke', name: 'Supreme Sweatjacke', priceCents: 26000, currency: 'eur', available: true, stock: 1 },
  'supreme-tshirt': { id: 'supreme-tshirt', name: 'Supreme T-Shirt', priceCents: 11000, currency: 'eur', available: true, stock: 1 },
  'balenciaga-sweatjacke': { id: 'balenciaga-sweatjacke', name: 'Balenciaga Sweatjacke', priceCents: 59000, currency: 'eur', available: false, stock: 1 },
  'corteiz-hoodie': { id: 'corteiz-hoodie', name: 'Corteiz Hoodie', priceCents: 14000, currency: 'eur', available: true, stock: 1 },
  'cp-company': { id: 'cp-company', name: 'CP Company Jacke', priceCents: 21000, currency: 'eur', available: true, stock: 1 },
  'dior-sorayama-hoodie': { id: 'dior-sorayama-hoodie', name: 'Dior × Sorayama Hoodie', priceCents: 180000, currency: 'eur', available: true, stock: 1 },
  'carlo-colucci-1': { id: 'carlo-colucci-1', name: 'Carlo Colucci Strickjacke I', priceCents: 31000, currency: 'eur', available: true, stock: 1 },
  'carlo-colucci-2': { id: 'carlo-colucci-2', name: 'Carlo Colucci Strickjacke II', priceCents: 31000, currency: 'eur', available: true, stock: 1 },
  'spider-hoodie-pink': { id: 'spider-hoodie-pink', name: 'Spider Hoodie Pink', priceCents: 48000, currency: 'eur', available: true, stock: 1 },
  'ac-milan-trikot': { id: 'ac-milan-trikot', name: 'AC Milan Trikot', priceCents: 12000, currency: 'eur', available: true, stock: 1 },
  'real-madrid-trikot': { id: 'real-madrid-trikot', name: 'Real Madrid Trikot', priceCents: 11000, currency: 'eur', available: true, stock: 1 },
  'manchester-dhl': { id: 'manchester-dhl', name: 'Manchester × DHL Trikot', priceCents: 26000, currency: 'eur', available: true, stock: 1 },
  'olympique-marseille': { id: 'olympique-marseille', name: 'Olympique Marseille Trikot', priceCents: 11000, currency: 'eur', available: true, stock: 1 },
  'arabic-shirt': { id: 'arabic-shirt', name: 'Arabic Graphic Shirt', priceCents: 9500, currency: 'eur', available: true, stock: 1 },
  'redbull-jacket': { id: 'redbull-jacket', name: 'Red Bull Racing Jacke', priceCents: 18000, currency: 'eur', available: true, stock: 1 },
  'goat-tee': { id: 'goat-tee', name: 'GOAT T-Shirt', priceCents: 6900, currency: 'eur', available: true, stock: 1 },
  'lamborghini-polo': { id: 'lamborghini-polo', name: 'Ferrari Polo', priceCents: 8000, currency: 'eur', available: true, stock: 1 },
  'supreme-hoodie-logo-orange': { id: 'supreme-hoodie-logo-orange', name: 'Supreme Hoodie Logo Orange', priceCents: 29000, currency: 'eur', available: true, stock: 1 },
  'bape-tee-oversize': { id: 'bape-tee-oversize', name: 'Bape T-Shirt Oversize', priceCents: 14000, currency: 'eur', available: true, stock: 1 },
  'chief-keef-polo-newyork': { id: 'chief-keef-polo-newyork', name: 'Chief Keef Polo New York', priceCents: 7900, currency: 'eur', available: true, stock: 1 },
  'supreme-boxlogo-weis': { id: 'supreme-boxlogo-weis', name: 'Supreme Box Logo Weiß', priceCents: 49000, currency: 'eur', available: true, stock: 1 },
  'winterpulli': { id: 'winterpulli', name: 'Winterpulli', priceCents: 7000, currency: 'eur', available: true, stock: 1 },
  'xtc-sweater': { id: 'xtc-sweater', name: 'Tekkno Sweater', priceCents: 13000, currency: 'eur', available: true, stock: 1 },
  'bleached-cropped-tee': { id: 'bleached-cropped-tee', name: 'Bleached oversize Tee', priceCents: 7900, currency: 'eur', available: true, stock: 1 },
  'supreme-boxlogo-hoodie': { id: 'supreme-boxlogo-hoodie', name: 'Supreme Box Logo Hoodie', priceCents: 34000, currency: 'eur', available: true, stock: 1 },
  'arsenal-trikot': { id: 'arsenal-trikot', name: 'Arsenal Trikot', priceCents: 7000, currency: 'eur', available: true, stock: 1 },
  'bape-tee-superman': { id: 'bape-tee-superman', name: 'Bape T-Shirt Superman', priceCents: 15000, currency: 'eur', available: true, stock: 1 },
  'brasilien-jacket': { id: 'brasilien-jacket', name: 'Brasilien Jacke', priceCents: 13000, currency: 'eur', available: true, stock: 1 },
  'chicago-bulls-boxtee': { id: 'chicago-bulls-boxtee', name: 'Chicago Bulls Box Tee', priceCents: 5000, currency: 'eur', available: true, stock: 1 },
  'dhl-trainingsjacke': { id: 'dhl-trainingsjacke', name: 'DHL Trainingsjacke', priceCents: 16900, currency: 'eur', available: true, stock: 1 },
  'lakers-shirt': { id: 'lakers-shirt', name: 'Lakers Shirt', priceCents: 6900, currency: 'eur', available: true, stock: 1 },
  'newyork-longsleeve': { id: 'newyork-longsleeve', name: 'New York Longsleeve', priceCents: 9000, currency: 'eur', available: true, stock: 1 },
  'nike-hemd': { id: 'nike-hemd', name: 'Nike Hemd', priceCents: 5900, currency: 'eur', available: true, stock: 1 },
  'polo-mit-reiter': { id: 'polo-mit-reiter', name: 'Polo mit Reiter', priceCents: 18000, currency: 'eur', available: true, stock: 1 },
  'supreme-bandana-hoodie': { id: 'supreme-bandana-hoodie', name: 'Supreme Bandana Hoodie', priceCents: 21000, currency: 'eur', available: true, stock: 1 },
  'supreme-boxlogo-hoodie-camo': { id: 'supreme-boxlogo-hoodie-camo', name: 'Supreme Box Logo Hoodie Camo', priceCents: 32000, currency: 'eur', available: true, stock: 1 },
  'supreme-scarface-shirt': { id: 'supreme-scarface-shirt', name: 'Supreme Scarface Shirt', priceCents: 10000, currency: 'eur', available: false, stock: 0 },
  'vintage-printed-tee': { id: 'vintage-printed-tee', name: 'Vintage Printed Tee', priceCents: 5000, currency: 'eur', available: true, stock: 1 },
  'supreme-box-tee-black': { id: 'supreme-box-tee-black', name: 'Box Tee Schwarz', priceCents: 6900, currency: 'eur', available: true, stock: 1 },
  'lakers-sweater': { id: 'lakers-sweater', name: 'Lakers Sweater', priceCents: 8900, currency: 'eur', available: true, stock: 1 },
  'billionaire-boys-club-hose': { id: 'billionaire-boys-club-hose', name: 'Billionaire Boys Club Hose', priceCents: 24900, currency: 'eur', available: true, stock: 1 },
  'dior-umhaengetasche-blau': { id: 'dior-umhaengetasche-blau', name: 'Dior Umhängetasche Blau', priceCents: 38000, currency: 'eur', available: true, stock: 1 },
  'bape-miami-shirt': { id: 'bape-miami-shirt', name: 'Bape Miami Shirt', priceCents: 15000, currency: 'eur', available: true, stock: 1 },
  'bape-shirt-blau-rot': { id: 'bape-shirt-blau-rot', name: 'Bape Shirt Blau Rot', priceCents: 8000, currency: 'eur', available: true, stock: 1 },
  'bape-tshirt-japan': { id: 'bape-tshirt-japan', name: 'Bape T-Shirt Japan', priceCents: 12000, currency: 'eur', available: true, stock: 1 },
  'bape-tshirt-schwarz-rot': { id: 'bape-tshirt-schwarz-rot', name: 'Bape T-Shirt Schwarz Rot', priceCents: 15000, currency: 'eur', available: true, stock: 1 },
  'casablanca-tshirt': { id: 'casablanca-tshirt', name: 'Casablanca T-Shirt', priceCents: 12000, currency: 'eur', available: true, stock: 1 },
  'cuban-link-12g': { id: 'cuban-link-12g', name: 'Cuban Link Kette 12g', priceCents: 25000, currency: 'eur', available: true, stock: 1 },
  'cuban-link-18g': { id: 'cuban-link-18g', name: 'Cuban Link Kette 18g', priceCents: 35000, currency: 'eur', available: true, stock: 1 },
  'cuban-link-23g': { id: 'cuban-link-23g', name: 'Cuban Link Kette 23g', priceCents: 45000, currency: 'eur', available: true, stock: 1 },
  'sterlingsilber-kette-14g': { id: 'sterlingsilber-kette-14g', name: '925 Sterling Silber Kette 14g', priceCents: 18000, currency: 'eur', available: true, stock: 1 },
  'koenigkette-35g': { id: 'koenigkette-35g', name: 'Königskette 35g', priceCents: 55000, currency: 'eur', available: true, stock: 1 },
  'koenigskette-77g': { id: 'koenigskette-77g', name: 'Königskette 77g', priceCents: 95000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-abc-xxxl': { id: 'bape-shark-abc-xxxl', name: 'Bape Shark ABC Camo XXXL', priceCents: 48000, currency: 'eur', available: true, stock: 1 },
  'bape-shark-abc-halfzip': { id: 'bape-shark-abc-halfzip', name: 'Bape Shark ABC Camo Half-Zip', priceCents: 42000, currency: 'eur', available: true, stock: 1 },
  'palace-pullover': { id: 'palace-pullover', name: 'Palace Pullover', priceCents: 15000, currency: 'eur', available: true, stock: 1 },
  'palace-sweater': { id: 'palace-sweater', name: 'Palace Sweater', priceCents: 15000, currency: 'eur', available: true, stock: 1 },
  'polo-mit-reiter-schwarz': { id: 'polo-mit-reiter-schwarz', name: 'Polo mit Reiter Schwarz', priceCents: 18000, currency: 'eur', available: true, stock: 1 },
  'prada-pullover': { id: 'prada-pullover', name: 'Prada Pullover', priceCents: 39000, currency: 'eur', available: true, stock: 1 },
  'supreme-pufferjacket': { id: 'supreme-pufferjacket', name: 'Supreme Puffer Jacket', priceCents: 39000, currency: 'eur', available: true, stock: 1 },
  'iloveboobies-armband': { id: 'iloveboobies-armband', name: 'I Love Boobies Armband', priceCents: 1500, currency: 'eur', available: true, stock: 20 },
  'support-the-movement-bag': { id: 'support-the-movement-bag', name: 'Support The Movement Bag', priceCents: 4500, currency: 'eur', available: true, stock: 10 },
  'bape-shark-dyed-colorwash': { id: 'bape-shark-dyed-colorwash', name: 'Bape Shark Dyed Color Wash', priceCents: 44000, currency: 'eur', available: true, stock: 1 },
  'weisses-ash-tee': { id: 'weisses-ash-tee', name: 'Weißes Ash Tee', priceCents: 7900, currency: 'eur', available: true, stock: 1 },
  'laarve-watch-goldlila': { id: 'laarve-watch-goldlila', name: 'Laarve Watch Gold/Lila', priceCents: 25000, currency: 'eur', available: true, stock: 1 },
  'laarve-watch-schwarz': { id: 'laarve-watch-schwarz', name: 'Laarve Watch Schwarz', priceCents: 25000, currency: 'eur', available: true, stock: 1 },
    'cp-company-strick-sweater': { id: 'cp-company-strick-sweater', name: 'CP Company Strick Sweater', priceCents: 14000, currency: 'eur', available: true, stock: 1 },
    'stussy-strick-sweater': { id: 'stussy-strick-sweater', name: 'Stüssy Strick Sweater', priceCents: 18000, currency: 'eur', available: true, stock: 1 },
    'supreme-strickjacke': { id: 'supreme-strickjacke', name: 'Supreme Strickjacke',     priceCents: 24000, currency: 'eur', available: false, stock: 0 },
    'the-north-face-fleece-weiss': { id: 'the-north-face-fleece-weiss', name: 'The North Face Fleece Weiß', priceCents: 4000, currency: 'eur', available: true, stock: 1 },
    'the-north-face-fleece-jacke-grau': { id: 'the-north-face-fleece-jacke-grau', name: 'The North Face Fleece Jacke Grau', priceCents: 6500, currency: 'eur', available: true, stock: 1 },
    'the-north-face-fleece-rot': { id: 'the-north-face-fleece-rot', name: 'The North Face Fleece Rot', priceCents: 4000, currency: 'eur', available: true, stock: 1 },
    'the-north-face-fleece-grau': { id: 'the-north-face-fleece-grau', name: 'The North Face Fleece Grau',     priceCents: 3000, currency: 'eur', available: true, stock: 1 },
      'tearing-heart-tee': { id: 'tearing-heart-tee', name: 'Tearing Heart Tee', priceCents: 5000, currency: 'eur', available: true, stock: 1 },
      'ac-milan-trainingsjacke': { id: 'ac-milan-trainingsjacke', name: 'AC Milan Trainingsjacke', priceCents: 8500, currency: 'eur', available: true, stock: 1 },
      'fc-bayern-polo': { id: 'fc-bayern-polo', name: 'FC Bayern Polo', priceCents: 4500, currency: 'eur', available: true, stock: 1 },
      'manchester-united-trainingsjacke': { id: 'manchester-united-trainingsjacke', name: 'Manchester United Trainingsjacke', priceCents: 6500, currency: 'eur', available: true, stock: 1 },
      'olympique-marseille-trainingsjacke': { id: 'olympique-marseille-trainingsjacke', name: 'Olympique Marseille Trainingsjacke', priceCents: 8500, currency: 'eur', available: true, stock: 1 },
      'portugal-trainingsjacke': { id: 'portugal-trainingsjacke', name: 'Portugal Trainingsjacke', priceCents: 8500, currency: 'eur', available: true, stock: 1 },
      'polo-mit-reiter-weiss-blau': { id: 'polo-mit-reiter-weiss-blau', name: 'Polo mit Reiter Weiß/Blau', priceCents: 3500, currency: 'eur', available: true, stock: 1 },
      'billionaire-boys-club-jeansjacke': { id: 'billionaire-boys-club-jeansjacke', name: 'Billionaire Boys Club Jeansjacke', priceCents: 38000, currency: 'eur', available: true, stock: 1 },
      'la-martina-vintage-polo': { id: 'la-martina-vintage-polo', name: 'La Martina Vintage Polo', priceCents: 6500, currency: 'eur', available: true, stock: 1 },
      'sergio-tacchini-winterjacke': { id: 'sergio-tacchini-winterjacke', name: 'Sergio Tacchini Winterjacke', priceCents: 16500, currency: 'eur', available: true, stock: 1 },
      'vintage-taz-pullover': { id: 'vintage-taz-pullover', name: 'Vintage Taz Pullover', priceCents: 3500, currency: 'eur', available: true, stock: 1 },
      'avirex-lederjacke': { id: 'avirex-lederjacke', name: 'Avirex Lederjacke', priceCents: 80000, currency: 'eur', available: true, stock: 1 },
      'cropped-camo-sweatjacke': { id: 'cropped-camo-sweatjacke', name: 'Cropped Camo Sweatjacke', priceCents: 8500, currency: 'eur', available: true, stock: 1 },
      'spider-jacke': { id: 'spider-jacke', name: 'Spider Jacke', priceCents: 13000, currency: 'eur', available: true, stock: 1 },
      'nike-sportjacke': { id: 'nike-sportjacke', name: 'Nike Sportjacke', priceCents: 9000, currency: 'eur', available: false, stock: 0 },
      'real-madrid-tracksuit': { id: 'real-madrid-tracksuit', name: 'Real Madrid Tracksuit', priceCents: 12000, currency: 'eur', available: false, stock: 0 },
  }

export function getCatalogEntry(id: string): CatalogEntry | undefined {
  return catalog[id]
}
