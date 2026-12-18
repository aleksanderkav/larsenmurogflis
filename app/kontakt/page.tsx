import type { Metadata } from "next";
import KontaktSkjema from "@/components/KontaktSkjema";
import { Kontaktinfo, Prosess, Seksjonstopp, Sidetopp } from "@/components/Blokker";

export const metadata: Metadata = {
  title: "Kontakt og gratis befaring",
  description: "Ring, send e-post eller fyll ut skjemaet. Vi kommer gjerne på gratis befaring.",
};

export default function Kontakt() {
  return (
    <>
      <Sidetopp
        merkelapp="Kontakt"
        tittel="Bestill gratis befaring."
        ingress="Fortell kort hva du ønsker å få gjort, så tar vi kontakt. Vil du heller snakke med oss med en gang, er det bare å ringe."
        bilde="/bilder/illustrasjon/befaring.jpg"
      />
      <section className="bg-stein py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="rounded-sm bg-kritt p-6 shadow-[0_30px_80px_-40px_rgb(22_22_29/0.35)] sm:p-10">
            <KontaktSkjema />
          </div>
          <div>
            <Kontaktinfo />
            <div className="mt-12 rounded-sm bg-grafitt p-7 text-white sm:p-8">
              <p className="merkelapp text-rod">Tips</p>
              <p className="mt-3 leading-relaxed text-white/80">
                Har du bilder av rommet eller et eksempel du liker? Send dem gjerne på e-post, så er vi bedre forberedt til
                befaringen.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Seksjonstopp merkelapp="Hva skjer nå?" tittel="Fire steg fra første samtale til ferdig jobb." />
          <div className="mt-12">
            <Prosess />
          </div>
        </div>
      </section>
    </>
  );
}
