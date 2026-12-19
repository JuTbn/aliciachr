import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    // "isolate" garde l'image en arrière-plan à l'intérieur du footer
    <footer className="relative isolate mt-16 overflow-hidden">
      {/* Écorce vue de profil : on garde le haut, là où se trouve le bord déchiré */}
      <Image
        src="/images/site/ecorce-footer-x.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover object-[center_20%] opacity-20"
      />

      <nav
        aria-label="Informations légales"
        className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-2 px-6 pb-8 pt-10 font-serif text-lg md:pt-20"
      >
        <Link href="/mentions-legales" className="hover:underline">
          Mentions légales
        </Link>
        <Link href="/confidentialite" className="hover:underline">
          Confidentialité
        </Link>
        <Link href="/cgv" className="hover:underline">
          CGV
        </Link>
        <span>© 2026 Alicia Charrier</span>
      </nav>
    </footer>
  );
}