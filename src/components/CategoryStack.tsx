
import Image from "next/image";
import Link from "next/link";

type Props = {
  href: string;
  label: string;
  backSrc: string;
  frontSrc: string;
};

export default function CategoryStack({ href, label, backSrc, frontSrc }: Props) {
  return (
    <Link href={href} className="group block text-center">
      <div className="relative h-64">
        <div className="absolute inset-x-0 bottom-0 h-8 bg-shelf" />

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-end transition-transform group-hover:-translate-y-1">
          <div className="relative -mr-10 h-62 w-46 -rotate-6 bg-white shadow-md transition-transform hover:-translate-y-1">
            <Image src={backSrc} alt="" fill sizes="144px" className="object-contain" />
          </div>

          <div className="relative h-62 w-46 rotate-3 bg-white shadow-md transition-transform hover:-translate-y-1">
            <Image src={frontSrc} alt="" fill sizes="144px" className="object-contain" />
          </div>
        </div>
      </div>

      <p className="mt-3 text-2xl font-medium font-serif">{label}</p>
    </Link>
  );
}
