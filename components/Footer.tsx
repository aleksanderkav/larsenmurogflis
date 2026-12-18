import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { firma, godkjenninger, tjenester } from "@/innhold/nettsted";

export default function Footer() {
  const ar = new Date().getFullYear();
  return (
    <footer className="bg-grafitt fugenett-mork pb-24 text-white/70 md:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.3fr_0.9fr_1fr]">
          <div>
            <Image src="/logo/logo-mork.png" alt={firma.navn} width={1200} height={323} className="h-11 w-auto" />
            <p className="mt-6 max-w-xs leading-relaxed">
              Murer og flislegger i {firma.poststed}. Sentralt godkjent og godkjent lærebedrift.
            </p>
          </div>

          <div>
            <h2 className="merkelapp text-white">Kontakt</h2>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={`tel:${firma.telefonLenke}`} className="hover:text-white">
                  {firma.telefon}
                </a>
              </li>
              <li>
                <a href={`mailto:${firma.epost}`} className="whitespace-nowrap hover:text-white">
                  {firma.epost}
                </a>
              </li>
              <li>
                {firma.adresse}
                <br />
                {firma.postnummer} {firma.poststed}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="merkelapp text-white">Tjenester</h2>
            <ul className="mt-5 space-y-2.5">
              {tjenester.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tjenester/${t.slug}`} className="hover:text-white">
                    {t.tittel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tjenester" className="text-white underline decoration-rod underline-offset-4">
                  Alle tjenester
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="merkelapp text-white">Godkjenninger</h2>
            <ul className="mt-5 space-y-2.5">
              {godkjenninger.map((g) => (
                <li key={g.tittel}>
                  <a href={g.kilde} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    {g.tittel} <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ar} {firma.navn} · Org.nr. {firma.orgnr}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/personvern" className="hover:text-white">
              Personvern
            </Link>
            <span>Bilder merket «illustrasjon» er laget for å vise typen arbeid.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
