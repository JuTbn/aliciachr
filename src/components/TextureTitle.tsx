import type { ElementType, ReactNode } from "react";

type Props = {
  /** Balise du titre : "h1" ou "h2" */
  as?: ElementType;
  /** Taille, graisse, marges... (ce que tu mettrais sur le titre) */
  className?: string;
  /** Texture utilisée pour la bande */
  texture?: string;
  children: ReactNode;
};

export default function TextureTitle({
  as: Tag = "h2",
  className = "",
  texture = "/images/boutons/btn-1.jpg",
  children,
}: Props) {
  return (
    // "isolate" garde la bande derrière le texte sans passer derrière le fond de la page
    <Tag className={`relative isolate block w-fit ${className}`}>
      <span
        aria-hidden="true"
        className="absolute -left-3 bottom-[0.1em] -z-10 h-[0.45em] w-[2.4em] bg-cover bg-center"
        style={{ backgroundImage: `url(${texture})` }}
      />
      {children}
    </Tag>
  );
}