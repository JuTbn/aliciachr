import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { stripe } from "@/lib/stripe";
import TextureTitle from "@/components/TextureTitle";
import ClearCart from "@/components/ClearCart";

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 font-serif">
      <Suspense fallback={<p className="text-2xl">Chargement…</p>}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function getSession(id: string) {
  try {
    return await stripe.checkout.sessions.retrieve(id);
  } catch {
    return null;
  }
}

async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  // L'appel à Stripe ne doit se faire qu'à la requête, jamais pendant le prérendu
  await connection();

  const { session_id } = await searchParams;
  const session = session_id ? await getSession(session_id) : null;

  if (!session) {
    return (
      <>
        <p className="text-2xl">Aucune commande à afficher.</p>
        <Link
          href="/catalogue"
          className="mt-6 inline-block text-2xl underline underline-offset-4"
        >
          Retour au catalogue
        </Link>
      </>
    );
  }

  // Le statut vient de Stripe (vérifié côté serveur), pas de l'URL
  if (session.payment_status !== "paid") {
    return (
      <>
        <TextureTitle
          as="h1"
          className="text-5xl font-normal leading-tight md:text-7xl"
        >
          Paiement en attente
        </TextureTitle>
        <p className="mt-10 text-2xl">
          Votre paiement n&apos;est pas encore confirmé. Si vous avez été débité,
          la commande sera validée dans quelques instants.
        </p>
      </>
    );
  }

  const email = session.customer_details?.email;

  return (
    <>
      <ClearCart />
      <TextureTitle
        as="h1"
        className="text-5xl font-normal leading-tight md:text-7xl"
      >
        Merci !
      </TextureTitle>
      <p className="mt-10 text-3xl">Votre paiement est confirmé.</p>
      <p className="mt-4 text-2xl">
        Votre commande sera préparée puis expédiée à l&apos;adresse indiquée.
        {email ? ` Contact : ${email}.` : ""}
      </p>
      {/* TODO : envoyer un e-mail de confirmation (Resend) */}
      <Link
        href="/catalogue"
        className="mt-10 inline-block text-2xl underline underline-offset-4"
      >
        Retour au catalogue
      </Link>
    </>
  );
}