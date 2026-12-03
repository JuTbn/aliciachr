
import Link from "next/link";

export function ButtonLink({
  href,
  children,
  backgroundImage,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  backgroundImage: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden px-10 py-4 text-3xl font-semibold ${className}`}
    >
      {/* Image de fond */}
      <span
        className="absolute inset-0 -z-10 scale-100 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-110"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      />

      {/* Texte */}
      <span className="relative">
        {children}
      </span>
    </Link>
  );
}
