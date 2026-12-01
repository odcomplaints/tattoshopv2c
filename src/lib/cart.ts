import { workIdFromCartId } from '../data/claims'
import { getPodProduct } from '../data/printOnDemand'
import { isDigitalProduct } from '../data/digitalProducts'
import { shopItems } from '../data/shop'

/** Unique key of a cart line — the same POD product in two sizes is two lines. */
export function cartKey(entry: { id: string; size?: string }): string {
  return entry.size ? `${entry.id}::${entry.size}` : entry.id
}

/** Max quantity per cart line: POD items are printed to order, others are limited by stock; templates are one-offs. Digital services are made per event, so one per order. */
export function maxCartQuantity(id: string): number {
  if (workIdFromCartId(id) !== null) return 1
  if (isDigitalProduct(id)) return 1
  const pod = getPodProduct(id)
  if (pod) return pod.maxQuantity
  return shopItems.find((item) => item.id === id)?.stock ?? 1
}
