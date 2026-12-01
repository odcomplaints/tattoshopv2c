# 🛒 CHECKOUT SYSTEM - COMPLETE DOCUMENTATION

## 📚 DOCUMENTATION FILES

Ich habe für dich **4 umfassende Dokumentations-Dateien** erstellt, um dir einen 360°-Überblick über das Checkout-System zu geben:

### 1. **CHECKOUT_SYSTEM.md** ⭐ START HERE
📄 **Die Bibel des Checkout-Systems**

Enthält:
- 🏗️ Komplette Architektur-Übersicht
- 📂 Alle relevanten Dateien zum Bearbeiten
- 🔄 Wie der Checkout Flow funktioniert
- 🛠️ Häufige Änderungen (Versand, Länder, Text)
- 🚨 Wichtige Sicherheits-Hinweise
- 📊 Aktuelle Einstellungen im Überblick

**Lese das zuerst, wenn du die Basics verstehen willst**

---

### 2. **CHECKOUT_VISUAL_MAP.md** 🗺️
📄 **Visuelle Struktur & Datei-Übersicht**

Enthält:
- 🎨 ASCII-Diagramme des Layouts (Desktop/Mobile)
- 📂 Datei-Struktur mit Details
- 🔄 Checkout Flow Diagramm
- 🚀 Quick Edit Guide mit Beispielen
- 🔑 Stripe Konfiguration Übersicht
- 🏃 Technische Details

**Lese das, wenn du verstehen willst wie alles zusammenhängt**

---

### 3. **CHECKOUT_QUICK_REFERENCE.md** ⚡
📄 **Schnelle Referenz zum Nachschlagen**

Enthält:
- 📍 Tabelle mit Datei + Zeile für jeden Task
- 🔴 Was du NICHT ändern darfst
- 💡 Praktische Code-Beispiele
- 🔗 Verwandte Komponenten
- 🧪 Testing lokal mit Stripe Test-Karten
- 🐛 Häufige Fehler & Lösungen
- ✅ Deployment Checklist

**Lese das, wenn du schnell was ändern willst**

---

### 4. **CHECKOUT_APPEARANCE.md** 🖼️
📄 **Wie es jetzt aussieht & wie es funktioniert**

Enthält:
- 📱 Layout auf Mobile + Desktop
- 🎨 UI Komponenten Breakdown
- 🎭 Farbschema
- 🔘 Button Styling Details
- 📱 Responsive Verhalten
- ✨ Interaktive Zustände (Hover, Disabled, Loading)
- ⚠️ Aktuelle Limitations

**Lese das, wenn du das Design verstehen/ändern willst**

---

## 🎯 QUICK NAVIGATION

### "Ich will schnell verstehen, wie das System funktioniert"
1. Lese: **CHECKOUT_SYSTEM.md** (10 Minuten)
2. Lese: **CHECKOUT_VISUAL_MAP.md** (5 Minuten)

### "Ich will die Versandkosten ändern"
1. Gehe zu: **CHECKOUT_QUICK_REFERENCE.md** → "Change Shipping Cost"
2. Öffne: `api/checkout.ts` Line 240
3. Ändere: `amount: 500` zu `amount: 1000` (€10.00)

### "Ich will die Success-Page anpassen"
1. Gehe zu: **CHECKOUT_QUICK_REFERENCE.md** → "Change Success Page Message"
2. Öffne: `src/pages/SuccessPage.tsx` Line 42
3. Ändere: Beliebige Text-Strings

### "Ich will das Checkout-Layout designen"
1. Lese: **CHECKOUT_APPEARANCE.md** (Styling Details)
2. Öffne: `src/pages/CartPage.tsx`
3. Ändere: Tailwind CSS Klassen

### "Ich will deployen und bin unsicher"
1. Gehe zu: **CHECKOUT_QUICK_REFERENCE.md** → "DEPLOYMENT CHECKLIST"
2. Checke alle Punkte ab
3. Deploy auf Vercel/Cloudflare

---

## 🗂️ DATEIEN ZUM BEARBEITEN

**Frontend (React):**
- ✏️ `src/pages/CartPage.tsx` ← Cart-Anzeige & Buttons
- ✏️ `src/pages/SuccessPage.tsx` ← Success-Message
- ✏️ `src/data/shop.ts` ← Product-Namen (Display)
- ✏️ `src/data/catalog.ts` ← **Preise & Verfügbarkeit (Server!)**
- ✏️ `src/data/printOnDemand.ts` ← POD Größen & Config

**Backend (Stripe & Payments):**
- 🔴 `api/checkout.ts` ← **WICHTIGSTE DATEI** - Stripe Session-Creation
- `api/webhook.ts` ← Zahlungs-Bestätigung (nicht ändern ohne Grund)
- `api/booking.ts` ← Termin-Deposit (separate Checkout)

**Client-seitige Library:**
- `src/lib/checkout.ts` ← Sendet Cart zum Backend

**Display-Komponenten:**
- `src/components/ExpressPay.tsx` ← Apple/Google Pay Buttons
- `src/components/Layout.tsx` ← Footer (hide/show logic)

---

## 🔑 KEY INFORMATION

| Info | Wert | Datei |
|------|------|-------|
| **Versandkosten** | €5.00 | `api/checkout.ts:240` |
| **Versand-Länder** | 10 Länder (DE, AT, CH, etc.) | `api/checkout.ts:27` |
| **POD Größen** | M, L (ab letztem Update) | `src/data/printOnDemand.ts` |
| **Checkout System** | Stripe Hosted Checkout | `api/checkout.ts` |
| **Payment Methods** | Alle Stripe Methods | `api/checkout.ts:220` |
| **Success URL** | `/shop/success?session_id={ID}` | `api/checkout.ts:234` |
| **Cancel URL** | `/shop/cart?canceled=1` | `api/checkout.ts:235` |

---

## 🚨 WICHTIGE HINWEISE

⚠️ **Preise sind Server-seitig geschützt**
- Ändern nur in `src/data/catalog.ts`
- Backend validiert alle Preise (Client kann nicht manipulieren)

⚠️ **Stripe Keys im .env**
- `STRIPE_SECRET_KEY` = Geheim! Nicht committen!
- `STRIPE_PUBLISHABLE_KEY` = OK zu committen
- `STRIPE_WEBHOOK_SECRET` = Geheim! Nicht committen!

⚠️ **Webhook-Konfiguration nötig**
- Stripe Dashboard → Webhooks
- Ziel-URL: `https://yourdomain.com/api/webhook`
- Events: `checkout.session.completed`, `payment_intent.succeeded`

⚠️ **Deployment-Checklist beachten**
- Siehe: **CHECKOUT_QUICK_REFERENCE.md** → "DEPLOYMENT CHECKLIST"

---

## 🧪 TESTING

### Lokal testen
```bash
npm run dev
# → http://localhost:5173/shop
# → Füge Produkt hinzu
# → Gehe zu http://localhost:5173/shop/cart
# → Klick "Pay by card"
# → Stripe Test-Checkout wird geöffnet
```

### Stripe Test-Karten
- ✅ **Success:** `4242 4242 4242 4242` + beliebiges Future-Datum
- ❌ **Decline:** `4000 0000 0000 0002`
- 🔒 **3D Secure:** `4000 0025 0000 3155`

### Webhook lokal testen
```bash
stripe listen --events checkout.session.completed
# → Webhook URL wird angezeigt
# → Lokaler Webhook wird gefangen
```

---

## 📞 HÄUFIGE FRAGEN

### F: Wie ändere ich die Versandkosten?
A: Öffne `api/checkout.ts` Zeile 240, ändere `amount: 500` (€5.00)

### F: Wo ändere ich die Produktpreise?
A: Öffne `src/data/catalog.ts`, ändere `priceCents`

### F: Kann ich Rabatte/Coupons hinzufügen?
A: Nein, nicht im aktuellen System. Müsste in `api/checkout.ts` implementiert werden.

### F: Warum ist der Footer hidden?
A: Siehe `src/components/Layout.tsx` - Footer wird nur am Bottom angezeigt (neues Feature)

### F: Wie funktionieren Express Pay (Apple/Google)?
A: Siehe `src/components/ExpressPay.tsx` - Stripe zahlt directly on click

### F: Kann ich Produkte verstecken ohne zu löschen?
A: Ja! In `src/data/shop.ts`, setze `listed: false`

---

## 🔗 VERWANDTE DOCUMENTATION

- **Booking System:** `src/pages/BookingPage.tsx` (separate Deposit-Zahlungen)
- **Shop Context:** `src/context/ShopContext.tsx` (Cart State Management)
- **Stripe Docs:** https://stripe.com/docs/checkout
- **Webhook Docs:** https://stripe.com/docs/webhooks

---

## 📝 NEXT STEPS

1. **Lese:** `CHECKOUT_SYSTEM.md` für Overview
2. **Öffne:** Die Dateien in deinem Editor
3. **Teste:** Lokal mit `npm run dev`
4. **Deploy:** Mit Vercel/Cloudflare (siehe Checklist)
5. **Monitor:** Stripe Dashboard für Transactions

---

**Viel Erfolg! 🚀**

Bei Fragen zu spezifischen Code-Stellen → Check **CHECKOUT_QUICK_REFERENCE.md**
