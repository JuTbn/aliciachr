import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { artistEmail, customerEmail } from "@/lib/email-templates";

export function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY manquante dans .env");
  return new Resend(key);
}

// Réserve l'envoi (une seule fois par commande). Si l'envoi échoue,
// on libère la réservation pour qu'une nouvelle tentative soit possible.
const SLOTS = {
  customer: {
    claim: (id: number) =>
      prisma.order.updateMany({
        where: { id, customerEmailSentAt: null },
        data: { customerEmailSentAt: new Date() },
      }),
    release: (id: number) =>
      prisma.order.updateMany({
        where: { id },
        data: { customerEmailSentAt: null },
      }),
  },
  artist: {
    claim: (id: number) =>
      prisma.order.updateMany({
        where: { id, artistEmailSentAt: null },
        data: { artistEmailSentAt: new Date() },
      }),
    release: (id: number) =>
      prisma.order.updateMany({
        where: { id },
        data: { artistEmailSentAt: null },
      }),
  },
};

async function sendOnce(
  kind: keyof typeof SLOTS,
  orderId: number,
  send: () => Promise<void>
) {
  const { claim, release } = SLOTS[kind];
  const claimed = await claim(orderId);
  if (claimed.count === 0) return; // déjà envoyé

  try {
    await send();
  } catch (error) {
    await release(orderId);
    throw error;
  }
}

export async function sendOrderEmails(orderId: number) {
  if (!Number.isInteger(orderId)) return;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: { select: { name: true } } } } },
  });
  if (!order || order.status !== "PAID") return;

  const from = process.env.EMAIL_FROM;
  const artistAddress = process.env.ARTIST_EMAIL;
  if (!from || !artistAddress) {
    throw new Error("EMAIL_FROM ou ARTIST_EMAIL manquante dans .env");
  }

  const resend = getResend();
  const customerAddress = order.email;

  const tasks: Promise<void>[] = [];

  if (customerAddress) {
    tasks.push(
      sendOnce("customer", order.id, async () => {
        const mail = customerEmail(order);
        const { error } = await resend.emails.send(
          {
            from,
            to: customerAddress,
            replyTo: artistAddress,
            subject: mail.subject,
            html: mail.html,
            text: mail.text,
          },
          { idempotencyKey: `order-${order.id}-customer` }
        );
        if (error) throw new Error(`Resend (client) : ${error.message}`);
      })
    );
  }

  tasks.push(
    sendOnce("artist", order.id, async () => {
      const mail = artistEmail(order);
      const { error } = await resend.emails.send(
        {
          from,
          to: artistAddress,
          replyTo: customerAddress ?? undefined,
          subject: mail.subject,
          html: mail.html,
          text: mail.text,
        },
        { idempotencyKey: `order-${order.id}-artist` }
      );
      if (error) throw new Error(`Resend (artiste) : ${error.message}`);
    })
  );

  // Un échec d'envoi ne doit pas empêcher l'autre e-mail de partir
  const results = await Promise.allSettled(tasks);
  const failure = results.find((r) => r.status === "rejected");
  if (failure && failure.status === "rejected") throw failure.reason;
}



