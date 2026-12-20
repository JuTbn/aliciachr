import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  backgroundImage?: string;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  backgroundImage,
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`inline-block bg-shelf bg-cover bg-center px-3 py-1.5 transition-opacity hover:opacity-80 md:px-6 md:py-2 ${className}`}
      style={
        backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined
      }
    >
      {children}
    </Link>
  );
}