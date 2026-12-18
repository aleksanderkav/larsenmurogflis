import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { KontaktSeksjon, Seksjonstopp, Sidetopp, Tjenestegrid, UnderFlisen } from "@/components/Blokker";
import { firma, tjenester } from "@/innhold/nettsted";

export const dynamicParams = false;

export function generateStaticParams() {
  return tjenester.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = tjenester.find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: t.tittel,
    description: t.ingress,
    openGraph: { images: [{ url: t.bilde }] },
  };
}

const vatromsjobber = ["bad-og-vatrom", "membransmoring", "stop-og-avretting", "flislegging"];

export default async function Tjeneste({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = tjenester.find((x) => x.slug === slug);
  if (!t) notFound();

  return (
    <>
      <Sidetopp merkelapp="Tjeneste" tittel={t.tittel} ingress={t.kort} bilde={t.bilde}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#kontakt"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-rod px-7 py-4 font-semibold text-white transition hover:bg-rod-mork"
          >
            Bestill gratis befaring <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href={`tel:${firma.telefonLenke}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
          >
            <Phone className="size-4" aria-hidden /> {firma.telefon}
          </a>
        </div>
      </Sidetopp>

      <section className="bg-kritt py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Link href="/tjenester" className="inline-flex items-center gap-2 text-sm font-semibold text-bly hover:text-grafitt">
              <ArrowLeft className="size-4" aria-hidden /> Alle tjenester
            </Link>
            <p className="vis mt-8 font-display text-3xl leading-snug text-pretty sm:text-[2.2rem]">{t.ingress}</p>
          </div>
          <div className="vis rounded-sm border border-grafitt/10 bg-white p-7 sm:p-9">
            <h2 className="merkelapp text-rod">Dette gjør vi</h2>
            <ul className="mt-6 space-y-4">
              {t.punkter.map((p) => (
                <li key={p} className="flex gap-3 text-lg">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-rod/10">
                    <Check className="size-3.5 text-rod" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {t.ekteBilder && t.ekteBilder.length > 0 && (
          <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
            <Seksjonstopp merkelapp="Fra våre jobber" tittel="Bilder fra byggeplassen." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.ekteBilder.map((b, i) => (
                <figure key={b.src} className="vis" style={{ ["--forsinkelse" as string]: `${i * 90}ms` }}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-fuge">
                    <Image src={b.src} alt={b.tekst} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-bly">{b.tekst}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {vatromsjobber.includes(t.slug) && <UnderFlisen />}

      <section className="bg-stein py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Seksjonstopp merkelapp="Andre tjenester" tittel="Vi gjør også dette." />
          <div className="mt-12">
            <Tjenestegrid unntatt={t.slug} />
          </div>
        </div>
      </section>

      <KontaktSeksjon forvalgt={t.tittel} />
    </>
  );
}
