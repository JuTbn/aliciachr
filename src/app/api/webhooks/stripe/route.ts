import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { markOrderPaid, releaseOrder } from "@/lib/orders";
import { sendOrderEmails } from "@/lib/order-emails";

export async function POST(request: Request) {
  // Stripe signe les octets exacts envoyés : il faut lire le corps en texte brut
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Signature manquante", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return new Response("Signature invalide", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.payment_status === "paid") {
          await markOrderPaid(session);
          await sendOrderEmails(Number(session.client_reference_id));
        }
        break;
      }
      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        await releaseOrder(Number(session.client_reference_id), "EXPIRED");
        break;
      }
      case "checkout.session.async_payment_failed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await releaseOrder(Number(session.client_reference_id), "CANCELLED");
        break;
      }
    }
  } catch (e) {
    console.error(e);
    // Une réponse en erreur fait réessayer Stripe plus tard
    return new Response("Erreur de traitement", { status: 500 });
  }

  return Response.json({ received: true });
}