# 🛒 Checkout System - Dokumentation

## Übersicht

Das Checkout-System ist **vollständig in Stripe integriert** und nutzt Vercel Edge Functions für die Zahlungsverarbeitung. Es gibt zwei verschiedene Checkout-Flows:

1. **Shop Cart Checkout** (Produkte kaufen)
2. **Booking Deposit Checkout** (Termin buchen)

---

## 📂 Wichtigste Dateien zum Bearbeiten

### Frontend - Customer-seitiger Checkout

#### 1. **Cart Page** - `src/pages/CartPage.tsx`
📍 **Was wird hier angezeigt:**
- Warenkorb-Übersicht (alle Items)
- Quantity-Selector (+/- Buttons)
- Subtotal-Berechnung
- Sold-Out / Error-Meldungen
- Payment-Buttons (Express Pay + "Pay by card")

**Was man hier ändern kann:**
- 💱 Preisanzeige / Währung
- 🎨 Button-Styling (Express Pay Container, "Pay by card" Button)
- 📄 Text-Meldungen (Sold-Out, POD-Größen, Fehler)
- 🔢 Cart-Item-Layout (Größe, Menge, Preis)
- ✅ Validierungs-Fehler-Meldungen

---

#### 2. **Success Page** - `src/pages/SuccessPage.tsx`
📍 **Was wird hier angezeigt:**
- ✅ Bestätigungsmeldung (sowohl Booking als auch Shop)
- 🔖 Session-ID / Referenz-Nummer
- 🌐 Bilingual (Deutsch/Englisch)
- 🔗 Return-Links (Shop oder Home)

**Was man hier ändern kann:**
- 📝 Bestätigungstexte (DE/EN)
- 🎨 Layout & Styling
- 🔗 Return-Button Ziel
- 🎯 Tracking/Analytics-Integration

---

### Backend - Stripe Integration

#### 3. **Checkout API** - `api/checkout.ts` ⭐ WICHTIG
📍 **Was macht diese Datei:**
- Erstellt **Stripe Checkout Sessions**
- Validiert Cart-Items gegen Catalog
- Prüft auf Sold-Out-Items
- Prüft POD-Sizes
- Setzt Shipping-Options (5€ flat rate)
- Handelt beide Checkout-Types ab (Shop + Booking)

**Was man hier ändern kann:**
- 💶 **Versandkosten**: Zeile ~240 `fixed_amount: { amount: 500, currency: 'eur' }` (500 = 5.00 EUR)
- 🌍 **Versand-Länder**: Zeile ~27 `const SHIPPING_COUNTRIES = [...]`
- 📦 **Versand-Lieferdauer**: Zeile ~240+ `delivery_estimate`
- 💳 **Stripe Session-Optionen**: success/cancel URLs, payment methods, etc.
- 🏷️ **Product-Namen im Checkout**: z.B. POD-Items zeigen `Größe ${size}`

---

#### 4. **Checkout Helper** - `src/lib/checkout.ts`
📍 **Was macht diese Datei:**
- Sendet Cart-Daten an `/api/checkout` Backend
- Leitet zum Stripe Checkout weiter
- Error-Handling

---

### Daten

#### 5. **Shop Items** - `src/data/shop.ts`
- Product-Namen, Kategorien, Bilder
- Diese Namen erscheinen im Checkout

#### 6. **Catalog** - `src/data/catalog.ts`
- **Server-seitige** Preise (nicht änderbar vom Client!)
- Währungen, Verfügbarkeit
- Diese Preise werden im Backend verwendet

#### 7. **Print-on-Demand** - `src/data/printOnDemand.ts`
- Verfügbare Größen pro POD-Item
- Produktion-Zeit
- Max-Quantity

---

## 🔄 Checkout Flow

```
Customer klickt "Pay by card" in CartPage.tsx
         ↓
startCheckout() wird aufgerufen (src/lib/checkout.ts)
         ↓
POST /api/checkout mit Cart-Items (api/checkout.ts)
         ↓
Backend validiert Items gegen Catalog
Backend erstellt Stripe Checkout Session
         ↓
Session URL wird zurückgegeben
         ↓
Browser wird zu Stripe Checkout weitergeleitet
         ↓
Customer zahlt auf Stripe
         ↓
Success-Page zeigt success?session_id={ID}
         ↓
Cart wird geleert (useShop().clearCart())
```

---

## 🛠️ Was man häufig ändern möchte

### 1. Versandkosten ändern
📄 **Datei:** `api/checkout.ts` (Zeile ~240)
```typescript
fixed_amount: { amount: 500, currency: 'eur' } // = 5.00 EUR
// Ändern zu: 1000 = 10.00 EUR
```

### 2. Versandländer hinzufügen/entfernen
📄 **Datei:** `api/checkout.ts` (Zeile ~27)
```typescript
const SHIPPING_COUNTRIES = ['DE', 'AT', 'CH', 'NL', 'BE', 'LU', 'FR', 'DK', 'PL', 'CZ']
// Länder-Codes hinzufügen/löschen
```

### 3. Success-Page Text ändern
📄 **Datei:** `src/pages/SuccessPage.tsx`
- Text ist bilingual (DE/EN)
- Suche nach `language === 'de'` für deutsche/englische Varianten

### 4. Cart-Seite Styling ändern
📄 **Datei:** `src/pages/CartPage.tsx`
- Alle Klassen sind Tailwind CSS
- Buttons: `ExpressPay` Component + "Pay by card" Button
- Item-Liste: Flexbox Grid

### 5. Product-Namen im Checkout ändern
📄 **Datei:** `api/checkout.ts`
- Zeile ~200: `name: entry.name` → z.B. Product-Namen aus `src/data/shop.ts`
- Zeile ~201: `description:` → wird auch im Checkout angezeigt

---

## 🚨 WICHTIGE HINWEISE

⚠️ **Preise sind Server-seitig!**
- Preise in `src/data/catalog.ts` werden im Backend validiert
- Ein Client kann die Preise nicht ändern (das wäre unsicher)
- Wenn Preis ändern, dann in `src/data/catalog.ts` + `src/data/shop.ts`

⚠️ **Stripe konfigurieren**
- Environment Variables in `.env` / Vercel:
  - `STRIPE_SECRET_KEY` ← geheim halten!
  - `STRIPE_WEBHOOK_SECRET` ← für Webhooks
  - `SITE_URL` ← z.B. `https://odcomplaints.com`

⚠️ **Webhooks**
- Stripe sendet Zahlungs-Bestätigungen an `/api/webhook` 
- Diese Datei erstellt die finale Bestellung

---

## 📊 Aktuelle Einstellungen

| Setting | Wert | Datei |
|---------|------|-------|
| **Versandkosten** | 5,00 EUR | `api/checkout.ts:240` |
| **Versand-Liefertage (normal)** | 3-7 Tage | `api/checkout.ts:242` |
| **Versand-Liefertage (POD)** | 5-12 Tage | `api/checkout.ts:242` |
| **Versand-Länder** | DE, AT, CH, NL, BE, LU, FR, DK, PL, CZ | `api/checkout.ts:27` |
| **Rechnungsadresse** | Automatisch | `api/checkout.ts:235` |
| **Versandadresse** | Automatisch | `api/checkout.ts:236` |
| **Telefon-Nummer** | Nur für POD-Orders | `api/checkout.ts:239` |

---

## 🔗 Verwandte Dateien

- `/functions/api/checkout.ts` - Cloudflare Workers Version (Fallback)
- `api/webhook.ts` - Stripe Webhook Handler
- `api/booking.ts` - Termin-Buchungs-Checkout
- `src/components/ExpressPay.tsx` - Express-Payment Buttons (Apple Pay, Google Pay)
