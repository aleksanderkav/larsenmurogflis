import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileCheck, GraduationCap, Mail, MapPin, Phone, Plus, ShieldCheck } from "lucide-react";
import KontaktSkjema from "@/components/KontaktSkjema";
import { firma, godkjenninger, lag, prosess, sporsmal, tjenester, type Tjeneste } from "@/innhold/nettsted";

export function Seksjonstopp({
  merkelapp,
  tittel,
  ingress,
  mork = false,
  midtstilt = false,
}: {
  merkelapp: string;
  tittel: React.ReactNode;
  ingress?: string;
  mork?: boolean;
  midtstilt?: boolean;
}) {
  return (
    <div className={`vis max-w-2xl ${midtstilt ? "mx-auto text-center" : ""}`}>
      <p className={`merkelapp ${mork ? "text-rod" : "text-rod"}`}>{merkelapp}</p>
      <h2
        className={`mt-4 font-display text-[2.35rem] leading-[1.05] tracking-tight text-balance sm:text-5xl ${
          mork ? "text-white" : "text-grafitt"
        }`}
      >
        {tittel}
      </h2>
      {ingress && (
        <p className={`mt-5 text-lg leading-relaxed text-pretty ${mork ? "text-white/70" : "text-bly"}`}>{ingress}</p>
      )}
    </div>
  );
}

export function Illustrasjonsmerke({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none rounded-full bg-black/45 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/85 backdrop-blur ${className}`}
    >
      Illustrasjon
    </span>
  );
}

const ikoner = [ShieldCheck, GraduationCap, FileCheck];

export function Godkjenninger() {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm bg-grafitt/10 md:grid-cols-3">
      {godkjenninger.map((g, i) => {
        const Ikon = ikoner[i] ?? ShieldCheck;
        return (
          <a
            key={g.tittel}
            href={g.kilde}
            target="_blank"
            rel="noreferrer"
            className="vis group flex flex-col bg-kritt p-7 transition hover:bg-white sm:p-8"
            style={{ ["--forsinkelse" as string]: `${i * 100}ms` }}
          >
            <Ikon className="size-7 text-rod" strokeWidth={1.6} aria-hidden />
            <h3 className="mt-5 font-display text-2xl">{g.tittel}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-bly">{g.tekst}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
              Sjekk i registeret
              <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </a>
        );
      })}
    </div>
  );
}

export function Tjenestekort({ t, stor = false, i = 0 }: { t: Tjeneste; stor?: boolean; i?: number }) {
  return (
    <Link
      href={`/tjenester/${t.slug}`}
      className={`vis group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-sm bg-skifer ${
        stor ? "sm:col-span-2 sm:min-h-[26rem] lg:row-span-2 lg:min-h-0" : ""
      }`}
      style={{ ["--forsinkelse" as string]: `${(i % 3) * 90}ms` }}
    >
      <Image
        src={t.bilde}
        alt=""
        fill
        sizes={stor ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/0" />
      <Illustrasjonsmerke className="absolute right-3 top-3" />
      <div className="relative p-6 sm:p-7">
        <h3 className={`font-display text-white ${stor ? "text-4xl lg:text-5xl" : "text-[1.75rem]"} leading-tight`}>{t.tittel}</h3>
        <p className="mt-2 max-w-md text-white/75">{t.kort}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
          Les mer
          <span className="grid size-8 place-items-center rounded-full bg-rod transition group-hover:translate-x-1">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </span>
      </div>
    </Link>
  );
}

export function Tjenestegrid({ unntatt }: { unntatt?: string }) {
  const liste = tjenester.filter((t) => t.slug !== unntatt);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {liste.map((t, i) => (
        <Tjenestekort key={t.slug} t={t} stor={!unntatt && i === 0} i={i} />
      ))}
    </div>
  );
}

export function UnderFlisen() {
  return (
    <section className="relative overflow-hidden bg-grafitt fugenett-mork py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="vis relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#f7f4ee]">
            <Image
              src="/bilder/illustrasjon/lag-vatrom.jpg"
              alt="Tegning av lagene i et våtromsgulv: underlag, membran, lim, flis og fuge"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain p-4"
            />
          </div>
          <p className="mt-3 text-sm text-white/50">Illustrasjon. Det røde laget er membranen.</p>
        </div>
        <div className="order-1 lg:order-2">
          <Seksjonstopp
            mork
            merkelapp="Under flisen"
            tittel={
              <>
                Det viktigste i et bad er det du <em className="text-rod not-italic">ikke</em> ser.
              </>
            }
            ingress="Fliser kan alle se. Det som avgjør om badet holder i mange år, ligger under. Slik bygger vi det, lag for lag."
          />
          <ol className="mt-10 space-y-px">
            {lag.map((l, i) => (
              <li
                key={l.navn}
                className="vis grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-5"
                style={{ ["--forsinkelse" as string]: `${i * 80}ms` }}
              >
                <span className="font-display text-2xl text-rod">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold">{l.navn}</h3>
                  <p className="mt-1 leading-relaxed text-white/65">{l.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Prosess() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-sm bg-grafitt/10 sm:grid-cols-2 lg:grid-cols-4">
      {prosess.map((p, i) => (
        <li
          key={p.tittel}
          className="vis relative bg-kritt p-7 sm:p-8"
          style={{ ["--forsinkelse" as string]: `${i * 100}ms` }}
        >
          <span className="font-display text-6xl leading-none text-fuge">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-6 text-xl font-semibold">{p.tittel}</h3>
          <p className="mt-2 leading-relaxed text-bly">{p.tekst}</p>
          {i === 1 && (
            <span className="absolute right-6 top-7 rounded-full bg-rod px-3 py-1 text-xs font-semibold text-white">
              Gratis
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Sporsmal() {
  return (
    <div className="divide-y divide-grafitt/10 border-y border-grafitt/10">
      {sporsmal.map((s) => (
        <details key={s.sporsmal} className="group py-1">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-semibold sm:text-xl">
            {s.sporsmal}
            <Plus className="size-5 shrink-0 text-rod transition duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-bly">{s.svar}</p>
        </details>
      ))}
    </div>
  );
}

export function Kontaktinfo({ mork = false }: { mork?: boolean }) {
  const lenke = mork ? "text-white hover:text-rod" : "text-grafitt hover:text-rod";
  const dempet = mork ? "text-white/60" : "text-bly";
  return (
    <ul className="space-y-6">
      <li className="flex gap-4">
        <Phone className="mt-1 size-5 shrink-0 text-rod" aria-hidden />
        <div>
          <p className={`text-sm ${dempet}`}>Ring oss</p>
          <a href={`tel:${firma.telefonLenke}`} className={`font-display text-3xl transition ${lenke}`}>
            {firma.telefon}
          </a>
        </div>
      </li>
      <li className="flex gap-4">
        <Mail className="mt-1 size-5 shrink-0 text-rod" aria-hidden />
        <div className="min-w-0">
          <p className={`text-sm ${dempet}`}>Send e-post</p>
          <a href={`mailto:${firma.epost}`} className={`break-all text-lg font-semibold transition ${lenke}`}>
            {firma.epost}
          </a>
        </div>
      </li>
      <li className="flex gap-4">
        <MapPin className="mt-1 size-5 shrink-0 text-rod" aria-hidden />
        <div>
          <p className={`text-sm ${dempet}`}>Adresse</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${firma.adresse}, ${firma.postnummer} ${firma.poststed}`,
            )}`}
            target="_blank"
            rel="noreferrer"
            className={`text-lg font-semibold transition ${lenke}`}
          >
            {firma.adresse}, {firma.postnummer} {firma.poststed}
          </a>
        </div>
      </li>
    </ul>
  );
}

export function KontaktSeksjon({ forvalgt = "" }: { forvalgt?: string }) {
  return (
    <section id="kontakt" className="bg-stein py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Seksjonstopp
            merkelapp="Gratis befaring"
            tittel="Fortell oss hva du vil ha gjort."
            ingress="Vi kommer på befaring, ser på jobben og svarer på spørsmålene dine. Det koster ingenting."
          />
          <div className="vis mt-10">
            <Kontaktinfo />
          </div>
        </div>
        <div className="vis rounded-sm bg-kritt p-6 shadow-[0_30px_80px_-40px_rgb(22_22_29/0.35)] sm:p-10">
          <KontaktSkjema forvalgt={forvalgt} />
        </div>
      </div>
    </section>
  );
}

export function Sidetopp({
  merkelapp,
  tittel,
  ingress,
  bilde,
  illustrasjon = true,
  children,
}: {
  merkelapp: string;
  tittel: string;
  ingress?: string;
  bilde?: string;
  illustrasjon?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-grafitt fugenett-mork pb-16 pt-36 text-white sm:pb-24 sm:pt-44">
      {bilde && (
        <>
          <Image src={bilde} alt="" fill priority sizes="100vw" className="-z-10 animate-sakte-zoom object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-grafitt via-grafitt/80 to-grafitt/30" />
          {illustrasjon && <Illustrasjonsmerke className="absolute bottom-4 right-4" />}
        </>
      )}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="merkelapp text-rod">{merkelapp}</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {tittel}
        </h1>
        {ingress && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{ingress}</p>}
        {children}
      </div>
    </section>
  );
}
