import { formatPrice } from "@/lib/shop";

export type EmailOrder = {
  id: number;
  email: string | null;
  customerName: string | null;
  phone: string | null;
  shippingCents: number;
  totalCents: number;
  shippingName: string | null;
  shippingLine1: string | null;
  shippingLine2: string | null;
  shippingPostalCode: string | null;
  shippingCity: string | null;
  shippingCountry: string | null;
  billingLine1: string | null;
  billingLine2: string | null;
  billingPostalCode: string | null;
  billingCity: string | null;
  billingCountry: string | null;
  items: { quantity: number; priceCents: number; product: { name: string } }[];
};

const SHOP_NAME = "AliciaChr";

// Le contenu saisi par les clients ne doit jamais être inséré tel quel dans le HTML
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function countryName(code: string | null) {
  if (!code) return null;
  try {
    return new Intl.DisplayNames(["fr"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

const notEmpty = (line: string | null | undefined): line is string =>
  Boolean(line);

function shippingLines(o: EmailOrder) {
  return [
    o.shippingName,
    o.shippingLine1,
    o.shippingLine2,
    [o.shippingPostalCode, o.shippingCity].filter(notEmpty).join(" "),
    countryName(o.shippingCountry),
  ].filter(notEmpty);
}

function billingLines(o: EmailOrder) {
  return [
    o.billingLine1,
    o.billingLine2,
    [o.billingPostalCode, o.billingCity].filter(notEmpty).join(" "),
    countryName(o.billingCountry),
  ].filter(notEmpty);
}

const linesHtml = (lines: string[]) => lines.map(escapeHtml).join("<br>");

function layout(body: string) {
  return `<!doctype html>
<html lang="fr">
<body style="margin:0;padding:0;background:#fafaf8;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafaf8;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;font-family:Georgia,'Times New Roman',serif;color:#111111;">
          <tr><td style="font-size:34px;padding-bottom:24px;">${SHOP_NAME}</td></tr>
          <tr><td style="font-size:18px;line-height:1.6;">${body}</td></tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function itemsTable(order: EmailOrder) {
  const rows = order.items
    .map(
      (i) => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #d9d9d9;">${escapeHtml(i.product.name)} × ${i.quantity}</td>
        <td align="right" style="padding:8px 0;border-bottom:1px solid #d9d9d9;">${formatPrice(i.priceCents * i.quantity)}</td>
      </tr>`
    )
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;font-size:18px;">
      ${rows}
      <tr>
        <td style="padding:8px 0;">Frais de port</td>
        <td align="right" style="padding:8px 0;">${formatPrice(order.shippingCents)}</td>
      </tr>
      <tr>
        <td style="padding:12px 0;font-size:22px;"><strong>Total</strong></td>
        <td align="right" style="padding:12px 0;font-size:22px;"><strong>${formatPrice(order.totalCents)}</strong></td>
      </tr>
    </table>`;
}

function itemsText(order: EmailOrder) {
  return [
    ...order.items.map(
      (i) =>
        `- ${i.product.name} × ${i.quantity} : ${formatPrice(i.priceCents * i.quantity)}`
    ),
    `- Frais de port : ${formatPrice(order.shippingCents)}`,
    `Total : ${formatPrice(order.totalCents)}`,
  ].join("\n");
}

/** E-mail de confirmation envoyé au client */
export function customerEmail(order: EmailOrder) {
  const hello = order.customerName
    ? `Bonjour ${order.customerName},`
    : "Bonjour,";

  // TODO (légal) : ajouter ici le rappel du droit de rétractation, le lien vers
  // les CGV et les coordonnées du vendeur, une fois ces textes validés.
  const html = layout(`
    <p>${escapeHtml(hello)}</p>
    <p>Merci pour votre commande ! Votre paiement a bien été reçu.</p>
    <p style="margin-bottom:0;"><strong>Commande n°${order.id}</strong></p>
    ${itemsTable(order)}
    <p style="margin-bottom:4px;"><strong>Adresse de livraison</strong></p>
    <p style="margin-top:0;">${linesHtml(shippingLines(order))}</p>
    <p>Votre commande sera préparée avec soin, puis expédiée à cette adresse. Pour toute question, répondez simplement à cet e-mail.</p>
    <p>À bientôt,<br>${SHOP_NAME}</p>
  `);

  const text = [
    hello,
    "",
    "Merci pour votre commande ! Votre paiement a bien été reçu.",
    `Commande n°${order.id}`,
    "",
    itemsText(order),
    "",
    "Adresse de livraison :",
    ...shippingLines(order),
    "",
    "Votre commande sera préparée avec soin, puis expédiée à cette adresse. Pour toute question, répondez simplement à cet e-mail.",
    "",
    "À bientôt,",
    SHOP_NAME,
  ].join("\n");

  return {
    subject: `Votre commande n°${order.id} est confirmée`,
    html,
    text,
  };
}

/** E-mail de notification envoyé à l'artiste */
export function artistEmail(order: EmailOrder) {
  const contactHtml = [
    order.customerName ? escapeHtml(order.customerName) : null,
    order.email
      ? `<a href="mailto:${escapeHtml(order.email)}">${escapeHtml(order.email)}</a>`
      : null,
    order.phone ? escapeHtml(order.phone) : null,
  ]
    .filter(notEmpty)
    .join("<br>");

  const html = layout(`
    <p style="font-size:24px;margin-bottom:0;"><strong>Nouvelle commande n°${order.id}</strong></p>
    ${itemsTable(order)}
    <p style="margin-bottom:4px;"><strong>Client</strong></p>
    <p style="margin-top:0;">${contactHtml}</p>
    <p style="margin-bottom:4px;"><strong>À expédier à</strong></p>
    <p style="margin-top:0;">${linesHtml(shippingLines(order))}</p>
    <p style="margin-bottom:4px;"><strong>Adresse de facturation</strong></p>
    <p style="margin-top:0;">${linesHtml(billingLines(order))}</p>
  `);

  const text = [
    `Nouvelle commande n°${order.id}`,
    "",
    itemsText(order),
    "",
    "Client :",
    ...[order.customerName, order.email, order.phone].filter(notEmpty),
    "",
    "À expédier à :",
    ...shippingLines(order),
    "",
    "Adresse de facturation :",
    ...billingLines(order),
  ].join("\n");

  return {
    subject: `Nouvelle commande n°${order.id} · ${formatPrice(order.totalCents)}`,
    html,
    text,
  };
}



/** E-mail reçu par l'artiste quand un visiteur utilise le formulaire de contact */
export function contactEmail(m: {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}) {
  const fullName = `${m.firstName} ${m.lastName}`;
  // Évite tout retour à la ligne dans l'objet de l'e-mail
  const singleLineSubject = m.subject.replace(/\s+/g, " ").trim();

  const html = layout(`
    <p style="font-size:24px;margin-bottom:0;"><strong>Nouveau message depuis le site</strong></p>
    <p style="margin-bottom:4px;"><strong>De</strong></p>
    <p style="margin-top:0;">${escapeHtml(fullName)}<br><a href="mailto:${escapeHtml(m.email)}">${escapeHtml(m.email)}</a></p>
    <p style="margin-bottom:4px;"><strong>Objet</strong></p>
    <p style="margin-top:0;">${escapeHtml(singleLineSubject)}</p>
    <p style="margin-bottom:4px;"><strong>Message</strong></p>
    <p style="margin-top:0;white-space:pre-wrap;">${escapeHtml(m.message)}</p>
    <p style="font-size:14px;color:#757575;">Répondez directement à cet e-mail pour écrire à ${escapeHtml(m.firstName)}.</p>
  `);

  const text = [
    "Nouveau message depuis le site",
    "",
    `De : ${fullName} <${m.email}>`,
    `Objet : ${singleLineSubject}`,
    "",
    m.message,
    "",
    "Répondez directement à cet e-mail pour écrire à l'expéditeur.",
  ].join("\n");

  return {
    subject: `[Site] ${singleLineSubject}`,
    html,
    text,
  };
}