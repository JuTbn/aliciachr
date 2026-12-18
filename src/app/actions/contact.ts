"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getResend } from "@/lib/order-emails";
import { contactEmail } from "@/lib/email-templates";

const FIELDS = ["prenom", "nom", "mail", "objet", "message"] as const;
type FieldName = (typeof FIELDS)[number];

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<FieldName, string>>;
  /** Valeurs saisies, renvoyées pour ne rien faire retaper en cas d'erreur */
  values?: Partial<Record<FieldName, string>>;
};

const MAX_PER_EMAIL_PER_HOUR = 3;
const MAX_TOTAL_PER_HOUR = 20;

const SUCCESS_MESSAGE =
  "Merci ! Votre message a bien été envoyé. Je vous répondrai dès que possible.";

const schema = z.object({
  prenom: z
    .string()
    .trim()
    .min(1, "Merci d'indiquer votre prénom.")
    .max(80, "Prénom trop long."),
  nom: z
    .string()
    .trim()
    .min(1, "Merci d'indiquer votre nom.")
    .max(80, "Nom trop long."),
  mail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Adresse e-mail invalide.")
    .max(200, "Adresse e-mail trop longue."),
  objet: z
    .string()
    .trim()
    .min(1, "Merci d'indiquer un objet.")
    .max(150, "Objet trop long (150 caractères maximum)."),
  message: z
    .string()
    .trim()
    .min(10, "Votre message est un peu court.")
    .max(5000, "Message trop long (5000 caractères maximum)."),
});

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Piège à robots : ce champ est invisible pour un humain.
  // On fait semblant que tout s'est bien passé, sans rien envoyer.
  if (read(formData, "website") !== "") {
    return { status: "success", message: SUCCESS_MESSAGE };
  }

  const raw = Object.fromEntries(
    FIELDS.map((f) => [f, read(formData, f)])
  ) as Record<FieldName, string>;

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        typeof key === "string" &&
        (FIELDS as readonly string[]).includes(key) &&
        !fieldErrors[key as FieldName]
      ) {
        fieldErrors[key as FieldName] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Merci de corriger les champs indiqués.",
      fieldErrors,
      values: raw,
    };
  }

  const data = parsed.data;

  const from = process.env.EMAIL_FROM;
  const to = process.env.ARTIST_EMAIL;
  if (!from || !to) {
    console.error("Contact : EMAIL_FROM ou ARTIST_EMAIL manquante dans .env");
    return {
      status: "error",
      message: "Le formulaire est momentanément indisponible.",
      values: raw,
    };
  }

  // Limite d'envois : protège la boîte de l'artiste et le quota d'e-mails
  const since = new Date(Date.now() - 60 * 60 * 1000);
  const [fromSameEmail, total] = await Promise.all([
    prisma.contactMessage.count({
      where: { email: data.mail, createdAt: { gte: since } },
    }),
    prisma.contactMessage.count({ where: { createdAt: { gte: since } } }),
  ]);
  if (fromSameEmail >= MAX_PER_EMAIL_PER_HOUR || total >= MAX_TOTAL_PER_HOUR) {
    return {
      status: "error",
      message:
        "Trop de messages envoyés récemment. Réessayez plus tard, ou écrivez-moi directement par e-mail.",
      values: raw,
    };
  }

  // On enregistre d'abord : le message n'est pas perdu si l'envoi échoue
  const record = await prisma.contactMessage.create({
    data: {
      firstName: data.prenom,
      lastName: data.nom,
      email: data.mail,
      subject: data.objet,
      message: data.message,
    },
  });

  try {
    const mail = contactEmail({
      firstName: data.prenom,
      lastName: data.nom,
      email: data.mail,
      subject: data.objet,
      message: data.message,
    });

    const { error } = await getResend().emails.send({
      from,
      to,
      replyTo: data.mail,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
    if (error) throw new Error(error.message);

    await prisma.contactMessage.update({
      where: { id: record.id },
      data: { emailSentAt: new Date() },
    });
  } catch (e) {
    console.error("Contact : envoi impossible", e);
    return {
      status: "error",
      message:
        "Votre message n'a pas pu être envoyé. Réessayez dans un instant, ou écrivez-moi directement par e-mail.",
      values: raw,
    };
  }

  return { status: "success", message: SUCCESS_MESSAGE };
}