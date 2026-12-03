import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-shelf px-6 py-6 font-serif">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-2 text-sm">
        <Link href="/mentions-legales">Mentions légales</Link>
        <Link href="/confidentialite">Confidentialité</Link>
        <span>© 2026 Alicia Charrier</span>
      </nav>
    </footer>
  );
}