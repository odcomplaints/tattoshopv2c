# 🖼️ CHECKOUT PAGE - CURRENT APPEARANCE

## HOW IT LOOKS NOW

### Mobile View (< 768px)
```
┌─────────────────────────────────┐
│ [Logo]              [🤍] [🛒] 2 │  ← Header (sticky)
├─────────────────────────────────┤
│                                 │
│ ← SHOP  |  CART                 │
│                                 │
│ ⚠️ Checkout canceled —          │  ← If redirected from cancel
│    your cart is still here.      │
│                                 │
│ [Product 1 Image]               │
│ Product Name                 €X │
│ CATEGORY                        │
│ PRINT ON DEMAND · SIZE M        │  ← Only if POD
│ [−] 1 [+]  Remove               │
│                                 │
│ [Product 2 Image]               │
│ Product Name                 €Y │
│ ...                             │
│                                 │
│ ════════════════════════════    │
│                                 │
│ Subtotal (2 items)        €X+Y  │
│                                 │
│ Shipping and taxes are          │
│ calculated at checkout.         │
│                                 │
│ ⚠️ Please remove sold-out       │  ← If applicable
│    items to continue.           │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ [🍎] Apple Pay              │ │  ← Express Pay Options
│ │ [🔵] Google Pay             │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   PAY BY CARD               │ │  ← Primary Payment Button
│ │ (Shows "Redirecting..." when │ │
│ │  loading)                   │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  GD | Imprint | Privacy          │  ← Footer (hidden until bottom)
│  Instagram                       │
└─────────────────────────────────┘
```

### Desktop View (≥ 768px)
```
┌───────────────────────────────────────────────────────────────────┐
│ [Logo]                            [🤍] [🛒] 2  [Language Toggle]  │  ← Header (fixed on shop)
└───────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│ ← SHOP  |  CART                                                   │
│                                                                   │
│ ⚠️ Checkout canceled — your cart is still here.                  │
│                                                                   │
│ ┌──────────────────────────┐  ┌──────────────────────────────┐  │
│ │                          │  │  Subtotal (2 items)    €X+Y  │  │
│ │ [IMG] Product 1      €X  │  │                              │  │
│ │ CATEGORY                 │  │  Shipping and taxes are      │  │
│ │ SIZE M                   │  │  calculated at checkout.     │  │
│ │ [−] 1 [+]  Remove        │  │                              │  │
│ │                          │  │  ⚠️ Error messages here      │  │
│ │                          │  │                              │  │
│ │ [IMG] Product 2      €Y  │  │  ┌──────────────────────┐    │  │
│ │ CATEGORY                 │  │  │ [🍎] Apple Pay       │    │  │
│ │ SIZE L                   │  │  │ [🔵] Google Pay      │    │  │
│ │ [−] 2 [+]  Remove        │  │  │ (Express Options)    │    │  │
│ │                          │  │  └──────────────────────┘    │  │
│ │                          │  │                              │  │
│ │                          │  │  ┌──────────────────────┐    │  │
│ │                          │  │  │   PAY BY CARD        │    │  │
│ │                          │  │  │ (Primary Button)     │    │  │
│ │                          │  │  └──────────────────────┘    │  │
│ │                          │  │                              │  │
│ └──────────────────────────┘  └──────────────────────────────┘  │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘

                            (Footer at bottom only)
```

---

## UI COMPONENTS BREAKDOWN

### Cart Item Display
```
┌──────────────────────────────────────────┐
│ [Image]  Product Name              Price │
│ 80x96px  UPPERCASE                  €XX  │
│          Category                        │
│          Print on Demand · Size M        │
│          Quantity: [−] 1 [+]  Remove    │
└──────────────────────────────────────────┘
```

**Component Details:**
- Image: Lazy-loaded, blurred if sold-out
- Size: Lazy loading (50vw on mobile, 20vw on desktop)
- Quantity buttons: Disabled if sold-out or max reached
- Category: Smaller text, neutral color
- POD info: Shows "Print on Demand · Size M" if applicable
- Remove: Text link, red on hover

### Order Summary (Right Column)
```
┌─────────────────────────────┐
│ Subtotal (2 items)    €18.50│  ← All caps, gray text + amount
│                             │
│ Shipping and taxes are      │  ← Small gray text explaining
│ calculated at checkout.     │  ← fees added in Stripe
│                             │
│ [⚠️ ERROR BOX]              │  ← If errors exist
│ Error message in red        │
│                             │
│ ┌─────────────────────────┐ │
│ │ [🍎] [🔵]              │ │  ← Express Pay Component
│ │ Apple Pay / Google Pay  │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │   PAY BY CARD           │ │  ← Full-width border button
│ │ (Striped border, white) │ │  ← Text changes to "Redirecting..."
│ │ or "Redirecting..."     │ │     while loading
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

### Error/Warning Messages
```
⚠️ Design (all same style):

┌────────────────────────────────────────────┐
│ ⚠️ Please remove sold-out items to continue.│
│                                            │
│ Message: Small uppercase text              │
│ Border: 1px solid red (#FF3939)            │
│ Background: neutral-900 with 40% opacity   │
│ Padding: 16px all sides                    │
└────────────────────────────────────────────┘

Possible Messages:
- "Checkout canceled — your cart is still here."
- "⚠️ [Product name] is sold out"
- "⚠️ Please remove Print-on-Demand items without size"
- "⚠️ Checkout could not be started"
```

---

## COLOR SCHEME (CURRENT)

| Element | Color | CSS Class |
|---------|-------|-----------|
| Background | Very Dark Gray | `bg-neutral-950` |
| Text (Primary) | Light Gray | `text-neutral-100` |
| Text (Secondary) | Medium Gray | `text-neutral-300` |
| Text (Tertiary) | Dark Gray | `text-neutral-400` |
| Accent (Buttons) | Bright Red | `text-accent` (#FF3939) |
| Borders | Dark Gray | `border-neutral-800` |
| Button Hover | Light Gray | `hover:text-neutral-100` |
| Error | Red | `text-accent` |
| Button Border | Red | `border-accent` |

---

## BUTTON STYLING

### "Pay by Card" Button
- **Style:** Outlined (no fill)
- **Border:** 1px solid red (#FF3939)
- **Text:** White, uppercase, tracking-widest
- **Padding:** `px-5 py-3.5`
- **Hover:** Border changes to white (#f5f5f5)
- **Disabled:** Opacity 50%, cursor not-allowed
- **Width:** Full width (100%)

### Express Pay Buttons (Apple/Google)
- **Style:** Handled by Stripe/ExpressPay component
- **Appearance:** Native OS payment buttons
- **Layout:** Stacked or inline depending on screen

---

## RESPONSIVE BEHAVIOR

### Desktop (≥ 1024px)
- Two-column layout: Items (60%) | Summary (40%)
- Left column: `flex-col gap-6`
- Right column: Sticky height, with internal scrolling if needed
- Buttons: Full width of summary column

### Tablet (768px - 1023px)
- Two-column layout still active
- Summary column stickier
- Slightly smaller gaps

### Mobile (< 768px)
- Single column stacked
- Left column: Items list
- Right column: Summary below items
- Buttons: Full width
- More vertical spacing

---

## INTERACTIVE STATES

### Hover States
- Product name: Changes to red accent color
- Remove button: Changes to red accent color
- Quantity buttons: Text changes on hover
- Main button: Border color changes white on hover

### Disabled States
- Quantity [+] button: Opacity 50%, cursor not-allowed
- "Pay by card" button: Opacity 50%, cursor not-allowed (while loading or checkoutBlocked)
- Shows "Redirecting…" text while checkout in progress

### Loading State
- Button text: "Redirecting…" (shows Stripe is loading)
- Button disabled: Yes
- Spinner: None (simple text update)

---

## INFORMATION HIERARCHY

1. **Highest:** Product Image + Name + Price
2. **High:** Quantity controls, Remove button
3. **Medium:** Category, POD info
4. **Low:** "Shipping calculated at checkout" notice
5. **Alert:** Error/Warning messages (displayed with accent color)

---

## ACCESSIBILITY FEATURES

- ✅ All buttons have `aria-label` attributes
- ✅ Form controls properly labeled
- ✅ Color used with text (not color-only indicators)
- ✅ Sufficient contrast (white/gray on black)
- ✅ Keyboard navigation support
- ✅ Error messages announced with color + text

---

## CURRENT MISSING/LIMITATIONS

- ⚠️ No real-time shipping cost calculation (shown at Stripe checkout)
- ⚠️ No coupon/discount code field
- ⚠️ No quantity input field (only +/- buttons)
- ⚠️ No wishlist/save for later
- ⚠️ No product recommendations
- ⚠️ No live chat/support button
