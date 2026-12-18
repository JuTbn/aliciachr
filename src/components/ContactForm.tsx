"use client";

import { useActionState } from "react";
import Link from "next/link";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { status: "idle" };

const INPUT_CLASS =
  "w-full border-b border-shelf bg-transparent py-2 text-lg outline-none placeholder:text-stone focus:border-ink aria-[invalid=true]:border-red-800";

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  defaultValue,
  error,
  maxLength,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
  maxLength?: number;
}) {
  const errorId = `${id}-error`;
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
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        maxLength={maxLength}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={INPUT_CLASS}
      />
      {error && (
        <p id={errorId} className="mt-1 text-base text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState
  );
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="nom"
          label="Nom"
          autoComplete="family-name"
          defaultValue={values.nom}
          error={errors.nom}
          maxLength={80}
        />
        <Field
          id="prenom"
          label="Prénom"
          autoComplete="given-name"
          defaultValue={values.prenom}
          error={errors.prenom}
          maxLength={80}
        />
      </div>

      <Field
        id="mail"
        label="Mail"
        type="email"
        autoComplete="email"
        defaultValue={values.mail}
        error={errors.mail}
        maxLength={200}
      />
      <Field
        id="objet"
        label="Objet"
        defaultValue={values.objet}
        error={errors.objet}
        maxLength={150}
      />

      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Message"
          defaultValue={values.message}
          maxLength={5000}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${INPUT_CLASS} resize-none`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-base text-red-800">
            {errors.message}
          </p>
        )}
      </div>

      {/* Piège à robots : invisible et hors du parcours clavier */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Ne pas remplir ce champ</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="text-base">
        Ces informations servent uniquement à répondre à votre message. Pour en
        savoir plus, consultez la{" "}
        <Link href="/confidentialite" className="underline underline-offset-4">
          politique de confidentialité
        </Link>
        .
      </p>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-xl text-red-800">
          {state.message}
        </p>
      )}
      {state.status === "success" && state.message && (
        <p role="status" className="text-xl">
          {state.message}
        </p>
      )}

      <div className="text-right">
        <button
          type="submit"
          disabled={pending}
          className="bg-cover bg-center px-6 py-2 text-xl font-semibold transition-opacity hover:opacity-80 disabled:cursor-wait disabled:opacity-50"
          style={{ backgroundImage: "url(/images/boutons/btn-1.jpg)" }}
        >
          {pending ? "Envoi…" : "Envoyer"}
        </button>
      </div>
    </form>
  );
}