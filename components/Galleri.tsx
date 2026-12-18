"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Bilde = { src: string; tittel: string; tekst: string };

export default function Galleri({ bilder }: { bilder: Bilde[] }) {
  const [valgt, setValgt] = useState<number | null>(null);

  const lukk = useCallback(() => setValgt(null), []);
  const neste = useCallback(
    (steg: number) => setValgt((v) => (v === null ? v : (v + steg + bilder.length) % bilder.length)),
    [bilder.length],
  );

  useEffect(() => {
    if (valgt === null) return;
    const tast = (e: KeyboardEvent) => {
      if (e.key === "Escape") lukk();
      if (e.key === "ArrowRight") neste(1);
      if (e.key === "ArrowLeft") neste(-1);
    };
    document.addEventListener("keydown", tast);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tast);
      document.body.style.overflow = "";
    };
  }, [valgt, lukk, neste]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {bilder.map((b, i) => (
          <li key={b.src} className="vis" style={{ ["--forsinkelse" as string]: `${(i % 3) * 90}ms` }}>
            <button
              type="button"
              onClick={() => setValgt(i)}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-sm bg-fuge text-left"
            >
              <Image
                src={b.src}
                alt={b.tittel}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
                <span className="block font-display text-lg text-white sm:text-xl">{b.tittel}</span>
                <span className="mt-1 hidden text-sm text-white/75 sm:block">{b.tekst}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {valgt !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={bilder[valgt].tittel}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-grafitt/95 p-4 backdrop-blur"
          onClick={lukk}
        >
          <figure className="relative flex max-h-full w-full max-w-3xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[75svh] w-full">
              <Image src={bilder[valgt].src} alt={bilder[valgt].tittel} fill sizes="90vw" className="object-contain" quality={90} />
            </div>
            <figcaption className="mt-4 text-center text-white">
              <span className="font-display text-xl">{bilder[valgt].tittel}</span>
              <span className="mt-1 block text-sm text-white/70">{bilder[valgt].tekst}</span>
            </figcaption>
          </figure>
          <button type="button" onClick={lukk} aria-label="Lukk" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="size-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              neste(-1);
            }}
            aria-label="Forrige bilde"
            className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              neste(1);
            }}
            aria-label="Neste bilde"
            className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </>
  );
}
