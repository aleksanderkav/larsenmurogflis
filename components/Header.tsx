"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { firma } from "@/innhold/nettsted";

export const meny = [
  { href: "/tjenester", tekst: "Tjenester" },
  { href: "/#prosjekter", tekst: "Våre jobber" },
  { href: "/om-oss", tekst: "Om oss" },
  { href: "/jobb", tekst: "Jobb hos oss" },
  { href: "/kontakt", tekst: "Kontakt" },
];

export default function Header() {
  const sti = usePathname();
  const [rullet, setRullet] = useState(false);
  const [apen, setApen] = useState(false);

  useEffect(() => {
    const sjekk = () => setRullet(window.scrollY > 40);
    sjekk();
    window.addEventListener("scroll", sjekk, { passive: true });
    return () => window.removeEventListener("scroll", sjekk);
  }, []);

  useEffect(() => setApen(false), [sti]);

  useEffect(() => {
    document.body.style.overflow = apen ? "hidden" : "";
  }, [apen]);

  const lys = rullet && !apen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        lys
          ? "bg-kritt/90 shadow-[0_1px_0_rgb(22_22_29/0.08)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="relative z-10 shrink-0" aria-label={`${firma.navn}, til forsiden`}>
          <Image
            src={lys ? "/logo/logo-lys.png" : "/logo/logo-mork.png"}
            alt={firma.navn}
            width={1200}
            height={323}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label="Hovedmeny" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {meny.map((m) => {
              const aktiv = m.href !== "/#prosjekter" && sti.startsWith(m.href);
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    className={`relative text-[0.94rem] font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-rod after:transition-all ${
                      aktiv ? "after:w-full" : "after:w-0 hover:after:w-full"
                    } ${lys ? "text-grafitt" : "text-white"}`}
                  >
                    {m.tekst}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${firma.telefonLenke}`}
            className={`hidden items-center gap-2 text-[0.94rem] font-semibold md:flex ${
              lys ? "text-grafitt" : "text-white"
            }`}
          >
            <Phone className="size-4 text-rod" aria-hidden />
            {firma.telefon.replace("+47 ", "")}
          </a>
          <Link
            href="/kontakt"
            className="hidden rounded-full bg-rod px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rod-mork sm:inline-flex"
          >
            Gratis befaring
          </Link>
          <button
            type="button"
            onClick={() => setApen(!apen)}
            aria-expanded={apen}
            aria-controls="mobilmeny"
            aria-label={apen ? "Lukk meny" : "Åpne meny"}
            className={`relative z-10 grid size-11 place-items-center rounded-full lg:hidden ${
              lys ? "text-grafitt" : "text-white"
            }`}
          >
            {apen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobilmeny"
        className={`fixed inset-0 bg-grafitt fugenett-mork transition-opacity duration-300 lg:hidden ${
          apen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobilmeny" className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <ul className="space-y-1">
            {meny.map((m, i) => (
              <li
                key={m.href}
                className="transition-all duration-500"
                style={{
                  transitionDelay: apen ? `${80 + i * 50}ms` : "0ms",
                  opacity: apen ? 1 : 0,
                  transform: apen ? "none" : "translateY(12px)",
                }}
              >
                <Link href={m.href} className="block py-2 font-display text-4xl text-white">
                  {m.tekst}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <a
              href={`tel:${firma.telefonLenke}`}
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 font-semibold text-white"
            >
              <Phone className="size-5 text-rod" aria-hidden /> Ring {firma.telefon}
            </a>
            <Link
              href="/kontakt"
              className="flex items-center justify-center rounded-full bg-rod py-4 font-semibold text-white"
            >
              Bestill gratis befaring
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
