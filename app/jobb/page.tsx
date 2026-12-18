import type { Metadata } from "next";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { Seksjonstopp, Sidetopp } from "@/components/Blokker";
import { firma, jobb } from "@/innhold/nettsted";

export const metadata: Metadata = {
  title: "Jobb hos oss",
  description: "Larsen Mur og Flis AS ser etter murere og flisleggere. Godkjent lærebedrift i murer- og flisleggerfaget.",
};

function Liste({ tittel, punkter }: { tittel: string; punkter: string[] }) {
  return (
    <div className="vis rounded-sm border border-grafitt/10 bg-white p-7 sm:p-9">
      <h2 className="font-display text-3xl">{tittel}</h2>
      <ul className="mt-6 space-y-4">
        {punkter.map((p) => (
          <li key={p} className="flex gap-3 text-lg">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-rod/10">
              <Check className="size-3.5 text-rod" strokeWidth={3} aria-hidden />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Jobb() {
  return (
    <>
      <Sidetopp merkelapp="Jobb hos oss" tittel={jobb.tittel} ingress={jobb.ingress} bilde="/bilder/illustrasjon/team.jpg">
        <a
          href={`mailto:${firma.epost}?subject=${encodeURIComponent("Søknad")}`}
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-rod px-7 py-4 font-semibold text-white transition hover:bg-rod-mork"
        >
          Send søknad <ArrowRight className="size-4" aria-hidden />
        </a>
      </Sidetopp>

      <section className="bg-stein py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-2">
          <Liste tittel="Vi ser etter deg som" punkter={jobb.vi_ser_etter} />
          <Liste tittel="Vi tilbyr" punkter={jobb.vi_tilbyr} />
        </div>
      </section>

      <section className="bg-grafitt fugenett-mork py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-end">
          <Seksjonstopp mork merkelapp="Søknad" tittel="Klar for å bli med?" ingress={jobb.soknad} />
          <div className="vis flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href={`mailto:${firma.epost}?subject=${encodeURIComponent("Søknad")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rod px-7 py-4 font-semibold text-white transition hover:bg-rod-mork"
            >
              <Mail className="size-4" aria-hidden /> {firma.epost}
            </a>
            <a
              href={`tel:${firma.telefonLenke}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden /> Ring Sindre
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
