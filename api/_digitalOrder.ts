// Webhook-side handling for digital products/services (src/data/digitalProducts.ts),
// e.g. the animated techno flyer. Called from api/webhook.ts once a shop checkout
// containing digital line items is PAID.
//
// Sends:
//   - the buyer: black thank-you email with the logo as background + PDF invoice
//   - you: order notification with the event details from Stripe Checkout + PDF invoice
// The finished asset itself is made afterwards and sent to the buyer by hand.

import { getDigitalProduct } from '../src/data/digitalProducts.js'
import type { DigitalProduct } from '../src/data/digitalProducts.js'
import type { MailAttachment, SendMail } from './_claimFulfillment.js'
import { buildInvoicePdf, invoiceFilename, invoiceNumber, toBase64 } from './_invoice.js'
import type { PaidLineItem } from './_podOrder.js'

type Session = Record<string, unknown>

// Email clients need absolute, publicly reachable image URLs.
const LOGO_URL = 'https://www.odcomplaints.com/assets/email/logo.png'
/** Dark grey heart logo on black, used as the email background (public/assets/email/flyer-bg.png). */
const BACKGROUND_URL = 'https://www.odcomplaints.com/assets/email/flyer-bg.png'

export type DigitalLine = {
  product: DigitalProduct
  description: string
  quantity: number
  amountCents: number
}

export type EventDetail = { label: string; value: string }

export function isDigitalLineItem(item: PaidLineItem): boolean {
  const metadata = item.price?.product?.metadata as Record<string, string> | undefined
  return metadata?.digital === 'true'
}

export function toDigitalLines(lineItems: PaidLineItem[]): DigitalLine[] {
  const lines: DigitalLine[] = []
  for (const item of lineItems) {
    if (!isDigitalLineItem(item)) continue
    const product = getDigitalProduct(item.price?.product?.metadata?.product_id ?? '')
    if (!product) continue
    lines.push({
      product,
      description: item.description || product.label,
      quantity: item.quantity ?? 1,
      amountCents: item.amount_total ?? 0,
    })
  }
  return lines
}

/** Event details the buyer entered in Stripe Checkout (session.custom_fields). */
export function eventDetailsFromSession(session: Session): EventDetail[] {
  const fields = (session.custom_fields ?? []) as Array<{
    label?: { custom?: string }
    text?: { value?: string | null }
  }>
  return fields
    .map((field) => ({ label: field.label?.custom ?? '', value: field.text?.value?.trim() ?? '' }))
    .filter((field) => field.label && field.value)
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function money(cents: number): string {
  return `${(cents / 100).toFixed(2).replace('.', ',')} EUR`
}

/**
 * Black email with the heart logo as background. The background image is set on the
 * table cell (style + legacy `background` attribute for wider client support); the
 * cell also has a solid black background, so clients that drop the image still show
 * a clean black email.
 */
export function renderDigitalEmailHtml(options: {
  name: string
  lines: DigitalLine[]
  eventDetails: EventDetail[]
  total: number
  invoiceNo: string
}): string {
  const { name, lines, eventDetails, total, invoiceNo } = options
  const row = (label: string, value: string, strong = false) =>
    `<tr>
                  <td style="padding:10px 0;border-bottom:1px solid #262626;color:${strong ? '#ffffff' : '#d4d4d4'};font-size:13px;${strong ? 'font-weight:600;letter-spacing:1px;text-transform:uppercase;' : ''}">${label}</td>
                  <td style="padding:10px 0;border-bottom:1px solid #262626;color:${strong ? '#ffffff' : '#d4d4d4'};font-size:13px;text-align:right;white-space:nowrap;${strong ? 'font-weight:600;' : ''}">${value}</td>
                </tr>`
  const itemRows = lines
    .map((line) => row(`${line.quantity > 1 ? `${line.quantity}× ` : ''}${escapeHtml(line.description)}`, money(line.amountCents)))
    .join('')
  const eventRows = eventDetails.length
    ? `
                <p style="margin:28px 0 8px;color:#7a7a7a;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Deine Event-Infos</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${eventDetails
                    .map(
                      (detail) =>
                        `<tr><td style="padding:8px 0;border-bottom:1px solid #262626;color:#7a7a7a;font-size:11px;letter-spacing:1px;text-transform:uppercase;vertical-align:top;">${escapeHtml(detail.label)}</td><td style="padding:8px 0 8px 16px;border-bottom:1px solid #262626;color:#e5e5e5;font-size:13px;text-align:right;">${escapeHtml(detail.value)}</td></tr>`,
                    )
                    .join('')}
                </table>`
    : ''
  const deliverables = [...new Set(lines.map((line) => `${line.product.deliverable}, per E-Mail in ${line.product.deliveryTime}`))]

  return `
<!doctype html>
<html>
  <head>
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
  </head>
  <body style="margin:0;padding:0;background-color:#000000;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="background-color:#000000;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
            <tr>
              <td
                background="${BACKGROUND_URL}"
                bgcolor="#000000"
                style="background-color:#000000;background-image:url('${BACKGROUND_URL}');background-repeat:no-repeat;background-position:center 120px;background-size:100% auto;padding:0;"
              >
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:28px 32px 8px;">
                      <img src="${LOGO_URL}" alt="OD COMPLAINTS" width="140" style="display:block;border:0;outline:none;max-width:140px;height:auto;" />
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:32px;background-color:#000000;">
                      <p style="margin:0 0 6px;color:#FF3939;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Bestellbestätigung</p>
                      <h1 style="margin:0 0 16px;color:#f5f5f5;font-size:24px;letter-spacing:2px;text-transform:uppercase;font-weight:600;">Danke${name ? `, ${escapeHtml(name)}` : ''}!</h1>
                      <p style="margin:0 0 12px;color:#c4c4c4;font-size:14px;line-height:1.7;">Deine Zahlung ist angekommen. Schön, dass du dabei bist – wir freuen uns auf dein Event und legen jetzt mit deinem Flyer los.</p>
                      <p style="margin:0 0 24px;color:#c4c4c4;font-size:14px;line-height:1.7;">Du bekommst: ${deliverables.map(escapeHtml).join('<br>')}.</p>
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        ${itemRows}
                        ${row('Gesamt', money(total), true)}
                      </table>
                      ${eventRows}
                      <p style="margin:28px 0 0;color:#c4c4c4;font-size:13px;line-height:1.7;">Fehlt noch etwas, oder hast du Logos, Fotos oder Farben, die rein sollen? Antworte einfach auf diese Mail oder schreib an <a href="mailto:od.complaints@gmail.com" style="color:#FF3939;text-decoration:none;">od.complaints@gmail.com</a>.</p>
                      <p style="margin:20px 0 0;color:#7a7a7a;font-size:12px;line-height:1.6;">Rechnung ${escapeHtml(invoiceNo)} als PDF im Anhang.</p>
                      <p style="margin:32px 0 0;color:#f5f5f5;font-size:13px;letter-spacing:2px;text-transform:uppercase;">See you on the floor<br><span style="color:#FF3939;">— OD COMPLAINTS</span></p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:20px 32px 28px;">
                      <p style="margin:0;color:#4a4a4a;font-size:10px;letter-spacing:1px;text-transform:uppercase;">OD COMPLAINTS · odcomplaints.com · @od.complaints</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export function renderDigitalEmailText(options: {
  name: string
  lines: DigitalLine[]
  eventDetails: EventDetail[]
  total: number
  invoiceNo: string
}): string {
  const { name, lines, eventDetails, total, invoiceNo } = options
  return [
    `Danke${name ? `, ${name}` : ''}!`,
    '',
    'Deine Zahlung ist angekommen. Wir legen jetzt mit deinem Flyer los.',
    ...lines.map((line) => `Du bekommst: ${line.product.deliverable}, per E-Mail in ${line.product.deliveryTime}.`),
    '',
    ...lines.map((line) => `• ${line.quantity > 1 ? `${line.quantity}× ` : ''}${line.description} — ${money(line.amountCents)}`),
    `Gesamt: ${money(total)}`,
    ...(eventDetails.length ? ['', 'Deine Event-Infos:', ...eventDetails.map((detail) => `${detail.label}: ${detail.value}`)] : []),
    '',
    'Fehlt noch etwas, oder hast du Logos, Fotos oder Farben, die rein sollen? Antworte einfach auf diese Mail.',
    `Rechnung ${invoiceNo} als PDF im Anhang.`,
    '',
    'See you on the floor',
    '— OD COMPLAINTS',
  ].join('\n')
}

export function buildDigitalInvoice(session: Session, lines: DigitalLine[]): MailAttachment {
  const sessionId = String(session.id ?? '')
  const customer = session.customer_details as
    | { email?: string; name?: string; address?: Record<string, string | null> }
    | undefined
  const address = customer?.address
  // Same date source as the claim invoices so a re-sent mail keeps the same number.
  const date = typeof session.created === 'number' ? new Date(session.created * 1000) : new Date()
  return {
    filename: invoiceFilename(sessionId, date),
    content: toBase64(
      buildInvoicePdf({
        sessionId,
        language: 'de',
        date,
        buyerName: customer?.name || '',
        buyerEmail: customer?.email || '',
        buyerAddress: [
          address?.line1,
          address?.line2,
          [address?.postal_code, address?.city].filter(Boolean).join(' '),
          address?.country,
        ].filter((line): line is string => !!line),
        lines: lines.map((line) => ({
          description: `${line.quantity > 1 ? `${line.quantity}x ` : ''}${line.description}`,
          amountCents: line.amountCents,
        })),
      }),
    ),
  }
}

/** Buyer confirmation + owner notification for the digital part of a paid session. */
export async function sendDigitalOrderEmails(options: {
  session: Session
  lineItems: PaidLineItem[]
  resendKey: string
  from: string
  adminTo: string
  send: SendMail
}): Promise<void> {
  const { session, lineItems, resendKey, from, adminTo, send } = options
  const lines = toDigitalLines(lineItems)
  if (lines.length === 0) return

  const sessionId = String(session.id ?? '')
  const customer = session.customer_details as { email?: string; name?: string } | undefined
  const eventDetails = eventDetailsFromSession(session)
  const total = lines.reduce((sum, line) => sum + line.amountCents, 0)
  const date = typeof session.created === 'number' ? new Date(session.created * 1000) : new Date()
  const invoiceNo = invoiceNumber(sessionId, date)
  const invoice = buildDigitalInvoice(session, lines)
  const content = { name: customer?.name || '', lines, eventDetails, total, invoiceNo }
  const titles = lines.map((line) => line.product.label).join(', ')

  const tasks: Promise<unknown>[] = [
    send(
      resendKey,
      adminTo,
      from,
      `Neuer Auftrag — ${titles} (${money(total)}) — ${customer?.name || customer?.email || 'Kunde'}`,
      [
        `🎛 Neuer digitaler Auftrag: ${titles}`,
        `Kunde: ${customer?.name || '—'} <${customer?.email || 'keine E-Mail'}>`,
        `Betrag: ${money(total)}`,
        `Session: ${sessionId}`,
        '',
        'Event-Infos:',
        ...(eventDetails.length ? eventDetails.map((detail) => `  ${detail.label}: ${detail.value}`) : ['  (keine angegeben)']),
        '',
        ...lines.map((line) => `Liefern: ${line.product.deliverable} — Frist: ${line.product.deliveryTime}`),
        'Fertige Datei per E-Mail an den Kunden schicken. Rechnung als PDF im Anhang.',
      ].join('\n'),
      `<div style="font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;">
        <p><strong>🎛 Neuer digitaler Auftrag: ${escapeHtml(titles)}</strong><br>
        Kunde: ${escapeHtml(customer?.name || '—')} &lt;${escapeHtml(customer?.email || 'keine E-Mail')}&gt;<br>
        Betrag: ${money(total)}<br>Session: ${escapeHtml(sessionId)}</p>
        <p><strong>Event-Infos</strong><br>${
          eventDetails.length
            ? eventDetails.map((detail) => `${escapeHtml(detail.label)}: ${escapeHtml(detail.value)}`).join('<br>')
            : '(keine angegeben)'
        }</p>
        <p>${lines.map((line) => `Liefern: ${escapeHtml(line.product.deliverable)} — Frist: ${escapeHtml(line.product.deliveryTime)}`).join('<br>')}<br>
        Fertige Datei per E-Mail an den Kunden schicken. Rechnung als PDF im Anhang.</p>
      </div>`,
      [invoice],
    ),
  ]

  if (customer?.email) {
    tasks.push(
      send(
        resendKey,
        customer.email,
        from,
        `Danke für deine Bestellung – ${titles} · OD COMPLAINTS`,
        renderDigitalEmailText(content),
        renderDigitalEmailHtml(content),
        [invoice],
      ),
    )
  }

  const results = await Promise.allSettled(tasks)
  for (const result of results) {
    if (result.status === 'rejected') console.error(`[digital] ${sessionId} — email failed: ${result.reason}`)
  }
}
