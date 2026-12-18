import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import Galleri from "@/components/Galleri";
import {
  Godkjenninger,
  Illustrasjonsmerke,
  KontaktSeksjon,
  Prosess,
  Seksjonstopp,
  Sporsmal,
  Tjenestegrid,
  UnderFlisen,
} from "@/components/Blokker";
import { firma, forside, inspirasjon, jobb, omOss, prosjekter } from "@/innhold/nettsted";

export default function Forside() {
  return (
    <>
      {/* Toppen */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-grafitt text-white">
        <video
          className="absolute inset-0 -z-20 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/video/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/video/hero.webm" type="video/webm" />
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-grafitt via-grafitt/45 to-grafitt/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-grafitt/80 via-grafitt/20 to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 sm:pb-24">
          <p className="merkelapp vis synlig text-white/85">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.3em] bg-rod align-middle" />
            {forside.merkelapp}
          </p>
          <h1 className="vis synlig mt-6 max-w-4xl font-display text-[clamp(2.4rem,12.5vw,3.4rem)] leading-[0.98] tracking-tight tekstskygge sm:text-7xl lg:text-[6.5rem]">
            <Tittel tekst={forside.tittel} />
          </h1>
          <p
            className="vis synlig mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl"
            style={{ ["--forsinkelse" as string]: "120ms" }}
          >
            {forside.ingress}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/kontakt"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-rod px-8 py-4 text-[1.05rem] font-semibold text-white shadow-[0_10px_40px_-10px_rgb(229_18_74/0.7)] transition hover:bg-rod-mork"
            >
              {forside.knappPrimar}
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </Link>
            <a
              href={`tel:${firma.telefonLenke}`}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-[1.05rem] font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              <Phone className="size-5" aria-hidden />
              {firma.telefon}
            </a>
          </div>

          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-[0.95rem] text-white/85">
            {forside.tillit.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-rod" strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <Illustrasjonsmerke className="absolute bottom-4 right-4 hidden sm:block" />
      </section>

      {/* Godkjenninger */}
      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Seksjonstopp
              merkelapp="Papirene i orden"
              tittel="Ikke ta vårt ord for det. Sjekk selv."
              ingress="Godkjenningene våre ligger i offentlige registre. Trykk på et kort for å se dem."
            />
          </div>
          <div className="mt-12">
            <Godkjenninger />
          </div>
        </div>
      </section>

      {/* Tjenester */}
      <section id="tjenester" className="bg-stein py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Seksjonstopp
              merkelapp="Det vi gjør"
              tittel="Fra grunnmur til siste fuge."
              ingress="Murarbeid og flislegging, inne og ute. Store og små jobber, gjort i riktig rekkefølge."
            />
            <Link
              href="/tjenester"
              className="vis inline-flex shrink-0 items-center gap-2 font-semibold underline decoration-rod decoration-2 underline-offset-8"
            >
              Alle tjenester <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-14">
            <Tjenestegrid />
          </div>
        </div>
      </section>

      <UnderFlisen />

      {/* Ekte bilder */}
      <section id="prosjekter" className="bg-kritt py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Seksjonstopp
              merkelapp="Fra våre jobber"
              tittel="Bilder fra byggeplassen."
              ingress="Dette er bilder fra jobbene våre, fra underlag og membran til ferdig flislagt rom. Trykk for å se dem større."
            />
          </div>
          <div className="mt-14">
            <Galleri bilder={prosjekter} />
          </div>
        </div>
      </section>

      {/* Slik jobber vi */}
      <section className="bg-stein py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Seksjonstopp
            merkelapp="Slik jobber vi"
            tittel="Fire steg fra første samtale til ferdig jobb."
          />
          <div className="mt-14">
            <Prosess />
          </div>
        </div>
      </section>

      {/* Inspirasjon */}
      <section className="overflow-hidden bg-grafitt py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Seksjonstopp
              mork
              merkelapp="Inspirasjon"
              tittel="Hva drømmer du om?"
              ingress="Illustrasjoner av typen arbeid vi gjør. Ta med et bilde du liker på befaringen, så snakker vi om hva som passer hos deg."
            />
          </div>
        </div>
        <div className="mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {inspirasjon.map((b, i) => (
            <figure
              key={b.src}
              className="vis relative h-[26rem] w-[19rem] shrink-0 snap-start overflow-hidden rounded-sm sm:h-[32rem] sm:w-[24rem]"
              style={{ ["--forsinkelse" as string]: `${i * 70}ms` }}
            >
              <Image src={b.src} alt={b.tekst} fill sizes="24rem" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 font-display text-xl">
                {b.tekst}
              </figcaption>
              <Illustrasjonsmerke className="absolute right-3 top-3" />
            </figure>
          ))}
        </div>
      </section>

      {/* Om oss */}
      <section className="bg-kritt py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="vis relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/bilder/prosjekter/avretting-varmekabler.jpg"
                alt="Avretting av gulv over varmekabler"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 rounded-sm bg-rod px-6 py-5 text-white shadow-xl sm:-right-6">
              <p className="font-display text-4xl leading-none">6</p>
              <p className="mt-1 text-sm text-white/85">ansatte i firmaet</p>
            </div>
            <p className="mt-3 text-sm text-bly">Fra en av jobbene våre</p>
          </div>
          <div>
            <Seksjonstopp merkelapp="Om oss" tittel={omOss.tittel} />
            <div className="vis mt-6 space-y-4 text-lg leading-relaxed text-bly">
              {omOss.avsnitt.map((a) => (
                <p key={a}>{a}</p>
              ))}
            </div>
            <Link
              href="/om-oss"
              className="vis mt-8 inline-flex items-center gap-2 font-semibold underline decoration-rod decoration-2 underline-offset-8"
            >
              Mer om oss <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Jobb hos oss */}
      <section className="relative isolate overflow-hidden bg-skifer py-24 text-white sm:py-28">
        <Image src="/bilder/illustrasjon/team.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-skifer via-skifer/80 to-skifer/10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Seksjonstopp mork merkelapp="Jobb hos oss" tittel={jobb.tittel} ingress={jobb.ingress} />
            <div className="vis mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/jobb"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-grafitt transition hover:bg-stein"
              >
                Se hva vi ser etter <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href={`mailto:${firma.epost}?subject=${encodeURIComponent("Søknad")}`}
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Send søknad
              </a>
            </div>
          </div>
        </div>
        <Illustrasjonsmerke className="absolute bottom-4 right-4" />
      </section>

      {/* Spørsmål */}
      <section className="bg-kritt py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Seksjonstopp merkelapp="Spørsmål og svar" tittel="Lurer du på noe?" ingress="Her er det folk oftest spør om. Finner du ikke svaret, ring oss." />
          <div className="vis">
            <Sporsmal />
          </div>
        </div>
      </section>

      <KontaktSeksjon />
    </>
  );
}

/* Bryter overskriften etter første komma, så «Mur og flis,» står samlet på egen linje. */
function Tittel({ tekst }: { tekst: string }) {
  const [forste, ...resten] = tekst.split(", ");
  if (resten.length === 0) return <>{tekst}</>;
  return (
    <>
      {forste},<br />
      {resten.join(", ")}
    </>
  );
}
