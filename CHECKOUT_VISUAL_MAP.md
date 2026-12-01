# 🛒 CHECKOUT PAGE STRUCTURE - VISUAL MAP

## CURRENT CHECKOUT PAGE LAYOUT

```
┌─────────────────────────────────────────────────────────────────┐
│                        HEADER (Fixed)                            │
│  ← Shop Logo | ...                                 Fav Cart (∞) │
└─────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                      ← SHOP | CART (H1)                        │
│                                                                 │
│  [⚠️ Optional: Canceled message]                               │
│                                                                 │
│  ┌─ IF EMPTY ──────────────────────────────────────────────┐   │
│  │ Your cart is empty. → Browse the shop                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─ IF ITEMS EXIST ─────────────────────────────────────────┐  │
│  │                                                          │  │
│  │  LEFT COLUMN (60%):          │  RIGHT COLUMN (40%):    │  │
│  │  ══════════════════          │  ════════════════════   │  │
│  │                              │                          │  │
│  │  Item 1                      │  Subtotal (N items)    │  │
│  │  ├─ Image (thumb)            │  €XX.XX                │  │
│  │  ├─ Name                      │                        │  │
│  │  ├─ Price                     │  "Shipping and taxes  │  │
│  │  ├─ Category                  │   calculated at        │  │
│  │  ├─ POD info (if POD)         │   checkout"            │  │
│  │  ├─ Quantity: [-] N [+]       │                        │  │
│  │  └─ Remove                    │  [⚠️ Error messages]   │  │
│  │                              │  [⚠️ Sold-out warn]    │  │
│  │  Item 2                      │                        │  │
│  │  ... (same as Item 1)        │  ┌──────────────────┐  │  │
│  │                              │  │ [🍎] [🔵] Express│  │  │
│  │  Item N                      │  │      Pay Options │  │  │
│  │  ... (same as Item 1)        │  │ Apple Pay/G Pay  │  │  │
│  │                              │  └──────────────────┘  │  │
│  │                              │                        │  │
│  │                              │  ┌──────────────────┐  │  │
│  │                              │  │  PAY BY CARD     │  │  │
│  │                              │  │ (Primary button) │  │  │
│  │                              │  └──────────────────┘  │  │
│  │                              │                        │  │
│  └──────────────────────────────┴────────────────────────┘  │
│                                                                 │
└────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      FOOTER (Sticky)                            │
│       GD | Imprint | Privacy | Instagram                        │
│       (Hidden until scrolled to bottom)                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## FILE STRUCTURE & EDITING LOCATIONS

```
src/pages/CartPage.tsx  ← 👈 MAIN CHECKOUT DISPLAY
├─ Imports:
│  ├─ ExpressPay component (Apple/Google Pay buttons)
│  └─ startCheckout() from src/lib/checkout.ts
├─ Main Grid Layout (2-column on desktop, 1 on mobile)
├─ Left Column: Cart Items List
│  ├─ Item Image
│  ├─ Item Name + Price
│  ├─ Category Info
│  ├─ POD Info (if applicable)
│  ├─ Quantity Controls [-] [qty] [+]
│  └─ Remove Button
└─ Right Column: Order Summary
   ├─ Subtotal Display
   ├─ Error/Warning Messages
   ├─ ExpressPay Component
   └─ "Pay by card" Button

src/lib/checkout.ts ← Sends cart to backend
├─ startCheckout() function
├─ POST request to /api/checkout
└─ Redirect to Stripe on success

api/checkout.ts ← 🔴 BACKEND: Creates Stripe Session
├─ Validates items against catalog.ts
├─ Checks for sold-out items
├─ Validates POD sizes
├─ Creates line_items for Stripe
├─ Sets shipping options (€5.00 flat)
├─ Sets success/cancel URLs
├─ Sets billing/shipping collection
└─ Returns session URL

src/pages/SuccessPage.tsx ← Success confirmation
├─ Shows "Payment successful" message
├─ Displays session ID
├─ Clears cart
└─ Return links (Shop or Home)

src/data/catalog.ts ← 💰 SERVER-SIDE PRICES
├─ True prices (backend uses these, not client prices)
├─ Each product has priceCents
├─ Currency (EUR)
└─ Availability flag

src/data/shop.ts ← Product display info
├─ Product names
├─ Images
├─ Categories
└─ Client display copy

src/data/printOnDemand.ts ← POD-specific config
├─ Available sizes
├─ Production time
└─ Max quantity
```

---

## CHECKOUT FLOW DIAGRAM

```
                    CartPage.tsx
                        |
                        | User clicks
                        | "Pay by card"
                        v
                   startCheckout()
                   (src/lib/checkout.ts)
                        |
                        | POST /api/checkout
                        v
                   api/checkout.ts
                   (Vercel Edge Function)
                        |
                        ├─ Validate items
                        ├─ Check sold-out
                        ├─ Check POD sizes
                        ├─ Get prices from catalog.ts
                        ├─ Create line_items
                        └─ Create Stripe Session
                        |
                        v
                  Stripe Checkout
                  (Hosted by Stripe)
                        |
                        | Customer pays
                        v
                   success_url with
                   session_id={ID}
                        |
                        v
                  SuccessPage.tsx
                        |
                        ├─ Show confirmation
                        ├─ Clear cart
                        └─ Show session ID
```

---

## QUICK EDIT GUIDE

### 🎨 Change Cart Page Layout/Styling
📄 **File:** `src/pages/CartPage.tsx` (Lines 50-200)
- Tailwind classes for all styling
- Two-column grid on desktop: `lg:grid-cols-[1.4fr_1fr]`

### 💶 Change Shipping Cost
📄 **File:** `api/checkout.ts` (Line ~240)
```typescript
fixed_amount: { amount: 500, currency: 'eur' }  // 500 cents = €5.00
// Change to: amount: 1000  // = €10.00
```

### 🌍 Add/Remove Shipping Countries
📄 **File:** `api/checkout.ts` (Line ~27)
```typescript
const SHIPPING_COUNTRIES = ['DE', 'AT', 'CH', 'NL', 'BE', 'LU', 'FR', 'DK', 'PL', 'CZ']
// Add ISO country codes or remove them
```

### 📝 Change Success Page Message
📄 **File:** `src/pages/SuccessPage.tsx` (Lines 40-60)
```typescript
language === 'de'
  ? 'Deine Bestellung war erfolgreich...'  // German
  : 'Your payment was successful...'        // English
```

### 🔖 Change Product Names in Checkout
📄 **File:** `api/checkout.ts` (Line ~200)
```typescript
name: entry.name  // Uses name from catalog.ts
// Can add prefix/suffix: name: `${entry.name} - Custom Suffix`
```

### 💳 Change Payment Methods
📄 **File:** `api/checkout.ts`
- Currently: All Stripe payment methods (dynamic)
- To restrict: Set `payment_method_types: ['card']`

---

## KEY STRIPE CONFIGURATION

| Setting | Location | Current Value |
|---------|----------|----------------|
| Public Key | .env | `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` |
| Secret Key | .env | `STRIPE_SECRET_KEY` |
| Webhook Secret | .env | `STRIPE_WEBHOOK_SECRET` |
| Site URL | .env or api/checkout.ts | `SITE_URL` |
| Success URL | api/checkout.ts:234 | `/shop/success?session_id={ID}` |
| Cancel URL | api/checkout.ts:235 | `/shop/cart?canceled=1` |

---

## TECHNICAL DETAILS

**Technology Stack:**
- ✅ Stripe Checkout (hosted, no frontend complexity)
- ✅ Vercel Edge Functions (server-side safety)
- ✅ React Context (useShop() for cart state)
- ✅ TypeScript (type-safe)

**Security:**
- ✅ Prices validated on backend (not client)
- ✅ No credit card data touches your server (Stripe handles)
- ✅ Webhook verification (signature check)

**Performance:**
- ✅ Cart state in localStorage
- ✅ One-click checkout via Express Pay
- ✅ Lazy image loading on cart items
