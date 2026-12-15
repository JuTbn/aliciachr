import Image from "next/image";
import Link from "next/link";

type Props = {
  slug: string;
  name: string;
  categoryLabel: string;
  priceCents: number;
  imageUrl: string;
  soldOut: boolean;
};

export default function ProductCard({
  slug,
  name,
  categoryLabel,
  priceCents,
  imageUrl,
  soldOut,
}: Props) {
  const price = (priceCents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });

  return (
    <Link href={`/catalogue/${slug}`} className="group block font-serif">
      {/* Visuel posé sur l'étagère grise */}
      <div className="relative flex h-96 items-end justify-center px-4">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-shelf" />
        <div className="relative z-10 mb-8 flex items-end justify-center shadow-md transition-transform duration-300 group-hover:-translate-y-2">
          <Image
            src={imageUrl}
            alt={`${name}, ${categoryLabel.toLowerCase()}`}
            width={600}
            height={600}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-auto max-h-80 w-auto max-w-64 object-contain object-bottom"
          />
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-3xl font-normal">{name}</h2>
          <p className="mt-1 text-xl italic">{categoryLabel}</p>
        </div>
        <p className="text-2xl">{soldOut ? "Épuisé" : price}</p>
      </div>
    </Link>
  );
}