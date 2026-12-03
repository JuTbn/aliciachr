import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    // "isolate" garde l'image en arrière-plan à l'intérieur du footer
    <footer className="relative isolate mt-16 overflow-hidden">
      {/* Écorce vue de profil : on garde le haut, là où se trouve le bord déchiré */}
      <Image
        src="/images/site/ecorce-footer.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[center_15%] opacity-20"
      />

      <nav
        aria-label="Informations légales"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-2 px-6 pb-8 pt-40 font-serif text-lg md:pt-56"
      >
        <Link href="/mentions-legales" className="hover:underline">
          Mentions légales
        </Link>
        <Link href="/confidentialite" className="hover:underline">
          Confidentialité
        </Link>
        <span>© 2026 Alicia Charrier</span>
      </nav>
    </footer>
  );
}