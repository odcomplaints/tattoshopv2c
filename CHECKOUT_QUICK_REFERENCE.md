# 🏃 CHECKOUT QUICK REFERENCE

## 📍 FILES TO EDIT FOR COMMON TASKS

| Task | File | Lines | What to Change |
|------|------|-------|-----------------|
| **Change Cart Page Layout** | `src/pages/CartPage.tsx` | 70-200 | Tailwind CSS classes, grid layout |
| **Change Shipping Cost** | `api/checkout.ts` | 240 | `fixed_amount: { amount: 500 }` |
| **Add/Remove Countries** | `api/checkout.ts` | 27 | `SHIPPING_COUNTRIES` array |
| **Change Success Message** | `src/pages/SuccessPage.tsx` | 40-60 | Text strings (DE/EN bilingual) |
| **Change Product Display Name** | `src/data/shop.ts` | - | Product name field |
| **Change Product Price** | `src/data/catalog.ts` | - | `priceCents` field (server-side!) |
| **Add Payment Method** | `api/checkout.ts` | 220 | Add `payment_method_types` |
| **Change Delivery Estimate** | `api/checkout.ts` | 242-250 | `delivery_estimate` min/max values |
| **Change Success URL** | `api/checkout.ts` | 234 | `success_url` parameter |
| **Change Cancelled URL** | `api/checkout.ts` | 235 | `cancel_url` parameter |

---

## 🔴 CRITICAL: DO NOT CHANGE

❌ **Never directly modify on client:**
- Product prices (must be in `src/data/catalog.ts` and backend validates)
- Availability status (must check `src/data/catalog.ts`)
- Sold-out flags (backend manages these)

❌ **Never commit to source:**
- `STRIPE_SECRET_KEY` (keep in .env only)
- `STRIPE_WEBHOOK_SECRET` (keep in .env only)

---

## 🚀 HOW TO CHANGE CHECKOUT EXPERIENCE

### Example 1: Increase Shipping to €10

**File:** `api/checkout.ts` Line 240
```diff
- fixed_amount: { amount: 500, currency: 'eur' },
+ fixed_amount: { amount: 1000, currency: 'eur' },  // €10.00
```

### Example 2: Add Spain to Shipping Countries

**File:** `api/checkout.ts` Line 27
```diff
- const SHIPPING_COUNTRIES = ['DE', 'AT', 'CH', 'NL', 'BE', 'LU', 'FR', 'DK', 'PL', 'CZ']
+ const SHIPPING_COUNTRIES = ['DE', 'AT', 'CH', 'NL', 'BE', 'LU', 'FR', 'DK', 'PL', 'CZ', 'ES']
```

### Example 3: Change Success Message

**File:** `src/pages/SuccessPage.tsx` Line 42
```diff
- ? 'Deine Bestellung war erfolgreich...'
+ ? 'Vielen Dank für deine Bestellung!...'
```

### Example 4: Restrict to Card Only

**File:** `api/checkout.ts` Line 220 (after `mode: 'payment'`)
```diff
  mode: 'payment',
+ payment_method_types: ['card'],
  line_items: lineItems as unknown as import('./_stripe.js').FormValue[],
```

---

## 🔗 RELATED COMPONENTS

| Component | Purpose | File |
|-----------|---------|------|
| **ExpressPay** | Apple Pay / Google Pay buttons | `src/components/ExpressPay.tsx` |
| **Cart Context** | Cart state management | `src/context/ShopContext.tsx` |
| **Webhook Handler** | Process Stripe events | `api/webhook.ts` |
| **Booking Checkout** | Deposit payment flow | `api/booking.ts` |

---

## 🧪 TESTING CHECKOUT LOCALLY

1. Start dev server: `npm run dev`
2. Add item to cart: http://localhost:5173/shop
3. Go to cart: http://localhost:5173/shop/cart
4. Click "Pay by card"
5. Use Stripe test card: `4242 4242 4242 4242`
6. Success page: http://localhost:5173/shop/success

**Stripe Test Cards:**
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

---

## 🐛 DEBUGGING

### No Checkout Button
- Check: `startCheckout()` in `src/lib/checkout.ts` has correct endpoint
- Check: `api/checkout.ts` exists and is deployed
- Check: `STRIPE_SECRET_KEY` env var is set

### Payment Fails with Error
- Check: `api/checkout.ts` console logs (Vercel dashboard)
- Check: Stripe dashboard for failed transactions
- Check: Webhook logs: `api/webhook.ts`

### Wrong Price Shows
- Check: `src/data/catalog.ts` has correct `priceCents` value
- Check: Backend is validating against catalog (not client input)
- Check: No hardcoded prices in `api/checkout.ts`

### Country Not Available
- Check: Shipping country added to `SHIPPING_COUNTRIES` array
- Check: Country code is valid ISO 3166-1 alpha-2 format

---

## 📊 CHECKOUT METRICS

**Current Setup:**
- 🌍 10 shipping countries
- 💶 €5.00 flat shipping rate
- 🕐 3-7 days (normal), 5-12 days (POD)
- 💳 All Stripe payment methods enabled
- 🔐 PCI compliant (via Stripe)
- 📱 Mobile responsive (responsive design)

---

## 🔑 KEY ENVIRONMENT VARIABLES

```bash
# .env or Vercel Settings

# Stripe Keys (GET FROM STRIPE DASHBOARD)
STRIPE_PUBLISHABLE_KEY=pk_live_...  # Public, safe to commit
STRIPE_SECRET_KEY=sk_live_...        # SECRET! .env only!
STRIPE_WEBHOOK_SECRET=whsec_...      # SECRET! .env only!

# Site Configuration
SITE_URL=https://odcomplaints.com    # For redirect URLs

# Optional
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...  # Next.js convention
```

---

## ✅ DEPLOYMENT CHECKLIST

Before deploying to production:

- [ ] `STRIPE_SECRET_KEY` is set in production env
- [ ] `STRIPE_WEBHOOK_SECRET` is set in production env
- [ ] `SITE_URL` matches your domain
- [ ] Success URL points to `/shop/success` 
- [ ] Cancel URL points to `/shop/cart?canceled=1`
- [ ] Webhook URL in Stripe Dashboard: `https://yourdomain.com/api/webhook`
- [ ] All products have prices in `src/data/catalog.ts`
- [ ] POD products have sizes in `src/data/printOnDemand.ts`
- [ ] Shipping countries are set correctly
- [ ] Shipping cost is set correctly
