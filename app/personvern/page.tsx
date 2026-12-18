import type { Metadata } from "next";
import { Sidetopp } from "@/components/Blokker";
import { firma } from "@/innhold/nettsted";

export const metadata: Metadata = {
  title: "Personvern",
  description: `Slik behandler ${firma.navn} opplysningene du sender oss.`,
};

export default function Personvern() {
  return (
    <>
      <Sidetopp merkelapp="Personvern" tittel="Slik tar vi vare på opplysningene dine." />
      <section className="bg-kritt py-20 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-5 text-lg leading-relaxed text-bly sm:px-8 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-grafitt">
          <div>
            <h2>Hvem er ansvarlig</h2>
            <p className="mt-3">
              {firma.navn} (org.nr. {firma.orgnr}), {firma.adresse}, {firma.postnummer} {firma.poststed}, er ansvarlig for
              opplysningene du sender oss. Spørsmål kan sendes til{" "}
              <a className="text-grafitt underline underline-offset-4" href={`mailto:${firma.epost}`}>
                {firma.epost}
              </a>
              .
            </p>
          </div>
          <div>
            <h2>Kontaktskjemaet</h2>
            <p className="mt-3">
              Når du bruker skjemaet, sender vi navn, telefon, e-post, sted og meldingen din til e-postkassen vår. Vi bruker
              opplysningene bare til å svare deg og til å gi deg et tilbud. Nettsiden lagrer ikke skjemaet i noen database.
            </p>
            <p className="mt-3">
              Nettsiden driftes hos Vercel, og meldinger fra skjemaet sendes videre med e-posttjenesten Resend. De behandler
              opplysningene på våre vegne og bare for å levere tjenesten.
            </p>
          </div>
          <div>
            <h2>Informasjonskapsler og sporing</h2>
            <p className="mt-3">
              Nettsiden bruker ikke informasjonskapsler (cookies) til sporing eller annonser, og har ingen analyseverktøy fra
              tredjeparter.
            </p>
          </div>
          <div>
            <h2>Dine rettigheter</h2>
            <p className="mt-3">
              Du kan be om innsyn i, retting av eller sletting av opplysningene vi har om deg. Ta kontakt på e-post, så ordner
              vi det. Du kan også klage til Datatilsynet.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
