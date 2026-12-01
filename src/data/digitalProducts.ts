// Digital products / services sold through the regular shop cart.
//
// These are not shipped: after payment the buyer gets a confirmation email
// (black, logo background) with a PDF invoice, and the finished file is sent
// by email once it is made. The flow is:
//   1. Customer pays via Stripe Checkout (api/checkout.ts). Checkout asks for
//      the event details defined in `checkoutFields` below.
//   2. The Stripe webhook (api/webhook.ts → api/_digitalOrder.ts) emails the
//      buyer (thank-you + invoice) and you (order + event details + invoice).
//   3. You make the asset and email it to the buyer.
//
// Every id here must also exist in src/data/shop.ts (display copy) and
// src/data/catalog.ts (price). Kept separate on purpose so the admin panel's
// generated shop.ts/catalog.ts never wipes these details.
//
// Must stay free of asset/image imports — it is bundled into the edge functions.

export type DigitalCheckoutField = {
  /** Stripe custom field key: alphanumeric only, max 200 chars. */
  key: string
  /** Label shown in Stripe Checkout (max 50 chars). */
  label: string
  optional: boolean
}

export type DigitalProduct = {
  /** Product id — matches ShopItem.id / CatalogEntry.id */
  id: string
  /** Short product type for emails and the invoice, e.g. "Techno Flyer (Video)". */
  label: string
  /** What the buyer receives, shown in the confirmation email. */
  deliverable: string
  /** Delivery time shown to the buyer. */
  deliveryTime: string
  /** Extra fields Stripe Checkout asks for (Stripe allows max 3 per session). */
  checkoutFields: DigitalCheckoutField[]
}

export const digitalProducts: Record<string, DigitalProduct> = {
  'techno-flyer-video': {
    id: 'techno-flyer-video',
    label: 'Techno Flyer (Video)',
    deliverable: 'Animierter Flyer als MP4, 1080 × 1920 (9:16), ca. 10–15 Sekunden',
    deliveryTime: '5–7 Werktage',
    checkoutFields: [
      { key: 'eventdate', label: 'Event-Name & Datum', optional: false },
      { key: 'lineup', label: 'Line-up / Acts', optional: true },
      { key: 'location', label: 'Location / Stadt', optional: true },
    ],
  },
}

export function getDigitalProduct(id: string): DigitalProduct | undefined {
  // hasOwn: plain `obj[id]` would also match inherited keys like "toString".
  return Object.hasOwn(digitalProducts, id) ? digitalProducts[id] : undefined
}

export function isDigitalProduct(id: string): boolean {
  return getDigitalProduct(id) !== undefined
}
