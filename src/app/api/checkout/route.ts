import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { CartError, createPendingOrder, releaseOrder } from "@/lib/orders";
import { CHECKOUT_MINUTES, MAX_PER_ITEM, SHIPPING } from "@/lib/shop";

const bodySchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(100),
        quantity: z.number().int().min(1).max(MAX_PER_ITEM),
      })
    )
    .min(1)
    .max(30),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Panier invalide." }, { status: 400 });
  }

  let order: Awaited<ReturnType<typeof createPendingOrder>>;
  try {
    order = await createPendingOrder(parsed.data.items);
  } catch (e) {
    if (e instanceof CartError) {
      return Response.json({ error: e.message }, { status: e.status });
    }
    console.error(e);
    return Response.json({ error: "Erreur serveur." }, { status: 500 });
  }

  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "fr",
      client_reference_id: String(order.id),
      expires_at: Math.floor(Date.now() / 1000) + CHECKOUT_MINUTES * 60,
      line_items: order.lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: "eur",
          unit_amount: l.priceCents,
          product_data: { name: l.name },
        },
      })),
      billing_address_collection: "required",
      phone_number_collection: { enabled: true },
      shipping_address_collection: { allowed_countries: SHIPPING.countries },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: SHIPPING.cents, currency: "eur" },
            display_name: SHIPPING.label,
          },
        },
      ],
      consent_collection: { terms_of_service: "required" },
      custom_text: {
        terms_of_service_acceptance: {
          message: `J'ai lu et j'accepte les [conditions générales de vente](${siteUrl}/cgv).`,
        },
        submit: {
          message: "Ceci est une commande avec obligation de paiement.",
        },
      },
      success_url: `${siteUrl}/commande/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/panier`,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return Response.json({ url: session.url });
  } catch (e) {
    console.error(e);
    // Stripe a échoué : on libère le stock réservé
    await releaseOrder(order.id, "CANCELLED");
    return Response.json(
      { error: "Impossible de lancer le paiement. Réessayez dans un instant." },
      { status: 500 }
    );
  }
}