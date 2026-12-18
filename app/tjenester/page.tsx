import type { Metadata } from "next";
import { KontaktSeksjon, Prosess, Seksjonstopp, Sidetopp, Tjenestegrid } from "@/components/Blokker";

export const metadata: Metadata = {
  title: "Tjenester",
  description:
    "Bad og våtrom, flislegging, murarbeid, membransmøring, støp og avretting, fuging, fasadepuss, terrasser og reparasjoner.",
};

export default function Tjenester() {
  return (
    <>
      <Sidetopp
        merkelapp="Tjenester"
        tittel="Alt innen mur og flis."
        ingress="Vi tar hele jobben eller den delen du trenger. Velg en tjeneste for å lese mer, eller bestill en gratis befaring."
        bilde="/bilder/illustrasjon/gang.jpg"
      />
      <section className="bg-stein py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Tjenestegrid />
        </div>
      </section>
      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Seksjonstopp merkelapp="Slik jobber vi" tittel="Fire steg fra første samtale til ferdig jobb." />
          <div className="mt-12">
            <Prosess />
          </div>
        </div>
      </section>
      <KontaktSeksjon />
    </>
  );
}
