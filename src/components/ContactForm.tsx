"use client";

import { ButtonLink } from "@/components/Button";


function Field({
  id,
  label,
  type = "text",
}: {
  id: string;
  label: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={label}
        className="w-full border-b border-shelf bg-transparent py-2 text-lg outline-none placeholder:text-stone focus:border-ink"
      />
    </div>
  );
}

export default function ContactForm() {
  return (
    // TODO : envoi réel à brancher (Server Action + Resend + Zod)
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6 font-serif">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="nom" label="Nom" />
        <Field id="prenom" label="Prénom" />
      </div>
      <Field id="mail" label="Mail" type="email" />
      <Field id="objet" label="Objet" />
      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Message"
          className="w-full resize-none border-b border-shelf bg-transparent py-2 text-lg outline-none placeholder:text-stone focus:border-ink"
        />
      </div>
      <div className="text-right">
        <div className="flex justify-end">
        <ButtonLink
          href="/contact"
          backgroundImage="/images/boutons/btn-1.jpg"
          className="text-2xl font-bold font-serif"
        >
          Envoyer
        </ButtonLink>
      </div>
      </div>
    </form>
  );
}