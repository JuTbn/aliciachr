import Link from "next/link";
import type { ReactNode } from "react";
import TextureTitle from "@/components/TextureTitle";
import { LEGAL_UPDATED } from "@/lib/legal";

/** Affiche une valeur ; si elle n'est pas remplie, elle est surlignée. */
export function Fill({ value }: { value: string }) {
  return value.startsWith("[") ? (
    <mark className="bg-yellow-200 px-1">{value}</mark>
  ) : (
    <>{value}</>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-4 text-3xl">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Ul({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 font-serif">
      <Link
        href="/"
        className="text-2xl underline underline-offset-4 transition-opacity hover:opacity-60"
      >
        ← Accueil
      </Link>

      <div className="mt-12">
        <TextureTitle
          as="h1"
          className="text-4xl font-normal leading-tight md:text-6xl"
        >
          {title}
        </TextureTitle>
        <p className="mt-4 text-xl italic">
          Dernière mise à jour : <Fill value={LEGAL_UPDATED} />
        </p>
      </div>

      <div className="mt-12 space-y-12 text-xl leading-relaxed">{children}</div>
    </main>
  );
}