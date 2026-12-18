import type { Metadata } from "next";
import Image from "next/image";
import { Godkjenninger, KontaktSeksjon, Seksjonstopp, Sidetopp, Sporsmal } from "@/components/Blokker";
import { firma, omOss } from "@/innhold/nettsted";

export const metadata: Metadata = {
  title: "Om oss",
  description: "Larsen Mur og Flis AS er et sentralt godkjent murer- og flisfirma og godkjent lærebedrift i Nordre Frogn.",
};

const fakta = [
  { tall: "6", tekst: "ansatte" },
  { tall: "TK1", tekst: "sentral godkjenning for murarbeid" },
  { tall: "Lære­bedrift", tekst: "i murer- og flisleggerfaget" },
];

export default function OmOss() {
  return (
    <>
      <Sidetopp
        merkelapp="Om oss"
        tittel={omOss.tittel}
        ingress={`${firma.navn} ledes av ${firma.dagligLeder} og holder til i ${firma.poststed}.`}
        bilde="/bilder/illustrasjon/murarbeid.jpg"
      />

      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="space-y-5 text-lg leading-relaxed text-bly">
            {omOss.avsnitt.map((a, i) => (
              <p key={a} className={`vis ${i === 0 ? "font-display text-3xl leading-snug text-grafitt" : ""}`}>
                {a}
              </p>
            ))}
          </div>
          <div className="vis relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/bilder/prosjekter/grunnmur.jpg"
                alt="Grunnmur i blokk"
                fill
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-bly">Fra en av jobbene våre</p>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
          <dl className="grid gap-px overflow-hidden rounded-sm bg-grafitt/10 sm:grid-cols-3">
            {fakta.map((f) => (
              <div key={f.tekst} className="vis bg-stein p-8">
                <dt className="font-display text-4xl text-rod sm:text-5xl">{f.tall}</dt>
                <dd className="mt-2 text-bly">{f.tekst}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-stein py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Seksjonstopp
            merkelapp="Godkjenninger"
            tittel="Sjekk oss i de offentlige registrene."
            ingress={`Organisasjonsnummer ${firma.orgnr}. Trykk på et kort for å åpne registeret.`}
          />
          <div className="mt-12">
            <Godkjenninger />
          </div>
        </div>
      </section>

      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Seksjonstopp merkelapp="Spørsmål og svar" tittel="Lurer du på noe?" />
          <Sporsmal />
        </div>
      </section>

      <KontaktSeksjon />
    </>
  );
}
