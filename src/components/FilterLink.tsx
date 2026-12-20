import Link from "next/link";
import type { ReactNode } from "react";

// Même texture que le filtre actif du catalogue
const TEXTURE = "/images/boutons/btn-2.jpg";

export default function FilterLink({
  href,
  active,
  scroll,
  children,
}: {
  href: string;
  active: boolean;
  /** false : ne remonte pas en haut de page à chaque changement de filtre */
  scroll?: boolean;
  children: ReactNode;
}) {
  // Filtre actif : bouton texturé, comme sur la page d'accueil
  if (active) {
    return (
      <li>
        <Link
          href={href}
          scroll={scroll}
          aria-current="true"
          // La bordure transparente garde la même taille que les boutons inactifs
          className="inline-block border border-transparent bg-shelf bg-cover bg-center px-6 py-2 font-serif text-2xl font-bold"
          style={{ backgroundImage: `url(${TEXTURE})` }}
        >
          {children}
        </Link>
      </li>
    );
  }

  // Filtres inactifs : simple cadre fin
  return (
    <li>
      <Link
        href={href}
        scroll={scroll}
        className="inline-block border border-shelf px-6 py-2 font-serif text-2xl text-stone transition-colors hover:border-ink hover:text-ink"
      >
        {children}
      </Link>
    </li>
  );
}