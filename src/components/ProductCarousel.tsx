"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Slide = { url: string; alt: string };

// Même texture que les boutons du site
const TEXTURE = "/images/boutons/btn-1.jpg";

export default function ProductCarousel({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (slides.length === 0) return null;

  const total = slides.length;
  const multiple = total > 1;

  function goTo(target: number) {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.min(Math.max(target, 0), total - 1);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  }

  const arrowClass =
    "absolute top-1/2 z-20 -translate-y-1/2 bg-cover bg-center px-3 py-1 font-serif text-2xl font-bold transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-30 md:px-4 md:py-2 md:text-3xl";

  return (
    <section
      aria-roledescription={multiple ? "carrousel" : undefined}
      aria-label="Photos du produit"
    >
      {/* Visuel posé sur l'étagère grise */}
      <div className="relative flex h-[28rem] items-end justify-center px-4 md:h-[36rem]">
        <div className="absolute inset-x-0 bottom-0 h-20 bg-shelf" />

        {/* Piste de défilement : une boîte à hauteur définie par photo */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onKeyDown={multiple ? handleKeyDown : undefined}
          tabIndex={multiple ? 0 : undefined}
          className="relative z-10 mb-10 flex h-[calc(100%-2.5rem)] w-full snap-x snap-mandatory overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          {slides.map((s, i) => (
            <div
              key={s.url}
              role="group"
              aria-roledescription={multiple ? "diapositive" : undefined}
              aria-label={multiple ? `${i + 1} sur ${total}` : undefined}
              // La marge intérieure laisse la place à l'ombre,
              // que la piste défilante découperait sinon
              className="h-full min-w-full snap-center px-4 pb-4 pt-2"
            >
              <div className="relative h-full w-full">
                <Image
                  src={s.url}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain object-bottom drop-shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>

        {multiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Photo précédente"
              className={`${arrowClass} left-1 md:left-2`}
              style={{ backgroundImage: `url(${TEXTURE})` }}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === total - 1}
              aria-label="Photo suivante"
              className={`${arrowClass} right-1 md:right-2`}
              style={{ backgroundImage: `url(${TEXTURE})` }}
            >
              →
            </button>
          </>
        )}
      </div>

      {/* Points de navigation */}
      {multiple && (
        <>
          <div
            role="group"
            aria-label="Choisir une photo"
            className="mt-4 flex items-center justify-center"
          >
            {slides.map((s, i) => (
              <button
                key={s.url}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Photo ${i + 1} sur ${total}`}
                aria-current={i === index ? "true" : undefined}
                className="p-2"
              >
                <span
                  className={`block h-3 w-3 rounded-full border border-ink transition-colors ${
                    i === index ? "bg-ink" : "bg-transparent hover:bg-shelf"
                  }`}
                />
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            Photo {index + 1} sur {total}
          </p>
        </>
      )}
    </section>
  );
}