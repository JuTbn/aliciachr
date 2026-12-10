"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Slide = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

// Même texture que les boutons du site
const TEXTURE = "/images/boutons/btn-1.jpg";

export default function ProjectCarousel({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (slides.length === 0) return null;

  const total = slides.length;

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
    "absolute top-1/2 z-10 -translate-y-1/2 bg-cover bg-center px-4 py-2 font-serif text-3xl font-bold transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-30 md:px-6 md:py-3 md:text-4xl";

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Photos du projet"
      className="relative"
    >
      {/* Piste de défilement */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        className="flex h-[60vh] snap-x snap-mandatory overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 md:h-[75vh] [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
      >
        {slides.map((s, i) => (
          <div
            key={s.url}
            role="group"
            aria-roledescription="diapositive"
            aria-label={`${i + 1} sur ${total}`}
            className="relative h-full min-w-full snap-center"
          >
            <Image
              src={s.url}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-contain"
            />
          </div>
        ))}
      </div>

      {/* Flèches (inutiles avec une seule photo) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Photo précédente"
            className={`${arrowClass} left-2`}
            style={{ backgroundImage: `url(${TEXTURE})` }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === total - 1}
            aria-label="Photo suivante"
            className={`${arrowClass} right-2`}
            style={{ backgroundImage: `url(${TEXTURE})` }}
          >
            →
          </button>
        </>
      )}

      {/* Compteur */}
      {total > 1 && (
        <p
          aria-live="polite"
          className="mt-4 text-center font-serif text-2xl italic"
        >
          {index + 1} / {total}
        </p>
      )}
    </section>
  );
}