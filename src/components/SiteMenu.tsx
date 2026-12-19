"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TextureTitle from "@/components/TextureTitle";

const ITEMS = [
  { href: "/", label: "Accueil", image: "/images/menu/tournesol-nb-marge.png" },
  { href: "/portfolio", label: "Portfolio", image: "/images/menu/portfolio-3.jpg" },
  { href: "/catalogue", label: "Mes créations", image: "/images/menu/mes-creations.jpeg" },
  { href: "/#contact", label: "Contact", image: "/images/menu/fourmi.png" },
] as const;

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  // Les photos ne sont montées (donc téléchargées) qu'à partir du premier signe d'intérêt
  const [warm, setWarm] = useState(false);

  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Bloque le défilement de la page derrière le menu
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      // Garde le focus clavier à l'intérieur du panneau
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      burgerRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  function openMenu() {
    setWarm(true);
    setOpen(true);
  }

  return (
    <>
      {/* Bouton burger, en haut à gauche */}
      <button
        ref={burgerRef}
        type="button"
        onClick={openMenu}
        onPointerEnter={() => setWarm(true)}
        onFocus={() => setWarm(true)}
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        aria-controls="site-menu"
        className="fixed left-4 top-4 z-50 flex items-center gap-3 bg-paper/90 px-4 py-3 font-serif shadow-sm backdrop-blur transition-opacity hover:opacity-70"
      >
        <span aria-hidden="true" className="flex h-5 w-7 flex-col justify-between">
          <span className="block h-0.5 w-full bg-ink" />
          <span className="block h-0.5 w-full bg-ink" />
          <span className="block h-0.5 w-full bg-ink" />
        </span>
        <span className="hidden text-xl md:inline">Menu</span>
      </button>

      {/* Voile sur la page : un clic le ferme */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[55] bg-ink/40 transition-opacity duration-500 motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panneau : monte depuis le bas sur les trois quarts de l'écran */}
      <div
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 z-[60] h-[75dvh] overflow-y-auto overscroll-contain bg-paper font-serif shadow-[0_-8px_30px_rgba(0,0,0,0.15)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-4 md:px-10">
          <p className="text-3xl md:text-4xl"></p>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="text-2xl underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            Fermer ✕
          </button>
        </div>

        <nav aria-label="Navigation principale" className="md:h-[calc(100%-5rem)]">
          <ul className="grid h-full grid-cols-2 gap-4 px-4 pb-8 md:grid-cols-4 md:gap-8 md:px-10 md:pb-10">
            {ITEMS.map((item) => (
              <li key={item.href} className="md:min-h-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex h-full flex-col"
                >
                  {/* Photo : proportion fixe sur mobile, hauteur disponible sur ordinateur */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-white shadow-md md:aspect-auto md:min-h-0 md:flex-1">
                    {warm && (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <TextureTitle
                    as="span"
                    className="mt-5 text-3xl font-normal md:text-5xl"
                  >
                    {item.label}
                  </TextureTitle>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}