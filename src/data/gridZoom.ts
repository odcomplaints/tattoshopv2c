// Zoom of each product photo inside its tile on the /shop grid.
//
// Product photos have different amounts of empty space around the item, so a
// single zoom never fits all of them. 1 = whole photo visible; larger values
// crop the edges. Kept separate from shop.ts because the admin panel
// regenerates that file.

/** Zoom for every product not listed below. */
export const DEFAULT_GRID_ZOOM = 1.2

/** Print-on-demand mockups already fill their tile. */
export const POD_GRID_ZOOM = 1

export const gridZoom: Record<string, number> = {
  'burberry-badehose': 0.95,
  'bape-miami-shirt': 1.05,
  'bape-tee-superman': 1.05,
  'billionaire-boys-club-hose': 1.05,
  'casablanca-tshirt': 1.05,
  'lakers-shirt': 1.35,
}
