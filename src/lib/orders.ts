import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { MAX_PER_ITEM } from "@/lib/shop";

export class CartError extends Error {
  status: number;
  constructor(message: string, status = 409) {
    super(message);
    this.status = status;
  }
}

/**
 * Relit les produits en base (les prix du navigateur ne sont jamais crédités),
 * réserve le stock des séries limitées et crée la commande en attente.
 */
export async function createPendingOrder(
  input: { slug: string; quantity: number }[]
) {
  // Fusionne les doublons éventuels
  const wanted = new Map<string, number>();
  for (const { slug, quantity } of input) {
    wanted.set(slug, (wanted.get(slug) ?? 0) + quantity);
  }

  const products = await prisma.product.findMany({
    where: { slug: { in: [...wanted.keys()] } },
  });
  if (products.length !== wanted.size) {
    throw new CartError("Un produit de votre panier n'existe plus.", 400);
  }

  const lines = products.map((p) => ({
    productId: p.id,
    name: p.name,
    priceCents: p.priceCents,
    quantity: wanted.get(p.slug)!,
    tracked: p.isLimited && p.stock !== null,
  }));

  if (lines.some((l) => l.quantity > MAX_PER_ITEM)) {
    throw new CartError("Quantité maximale dépassée pour un produit.", 400);
  }

  const subtotalCents = lines.reduce(
    (sum, l) => sum + l.priceCents * l.quantity,
    0
  );

  const order = await prisma.$transaction(async (tx) => {
    for (const l of lines) {
      if (!l.tracked) continue;
      // Décrémente seulement s'il reste assez de stock : atomique, donc sans survente
      const res = await tx.product.updateMany({
        where: { id: l.productId, stock: { gte: l.quantity } },
        data: { stock: { decrement: l.quantity } },
      });
      if (res.count === 0) {
        throw new CartError(
          `« ${l.name} » n'est plus disponible en quantité suffisante.`
        );
      }
    }

    return tx.order.create({
      data: {
        subtotalCents,
        totalCents: subtotalCents,
        items: {
          create: lines.map((l) => ({
            productId: l.productId,
            quantity: l.quantity,
            priceCents: l.priceCents,
          })),
        },
      },
    });
  });

  return { id: order.id, lines };
}

/** Commande abandonnée ou échouée : remet les exemplaires en vente. */
export async function releaseOrder(
  orderId: number,
  status: "EXPIRED" | "CANCELLED"
) {
  await prisma.$transaction(async (tx) => {
    // Ne traite qu'une fois : si la commande n'est plus PENDING, on s'arrête
    const res = await tx.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status },
    });
    if (res.count === 0) return;

    const items = await tx.orderItem.findMany({
      where: { orderId },
      include: { product: true },
    });
    for (const item of items) {
      if (item.product.isLimited && item.product.stock !== null) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
  });
}

/** Paiement confirmé par Stripe : enregistre le client et l'adresse. */
export async function markOrderPaid(session: Stripe.Checkout.Session) {
  const orderId = Number(session.client_reference_id);
  if (!Number.isInteger(orderId)) return;

  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;

  await prisma.order.updateMany({
    where: { id: orderId, status: "PENDING" },
    data: {
      status: "PAID",
      paidAt: new Date(),
      stripeSessionId: session.id,
      email: session.customer_details?.email ?? null,
      customerName: session.customer_details?.name ?? null,
      shippingName: shipping?.name ?? null,
      shippingLine1: address?.line1 ?? null,
      shippingLine2: address?.line2 ?? null,
      shippingPostalCode: address?.postal_code ?? null,
      shippingCity: address?.city ?? null,
      shippingCountry: address?.country ?? null,
      shippingCents: session.total_details?.amount_shipping ?? 0,
      totalCents: session.amount_total ?? 0,
      termsAcceptedAt: session.consent?.terms_of_service === "accepted" ? new Date() : null,
    },
  });
}