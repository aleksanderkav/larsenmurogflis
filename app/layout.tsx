import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { firma, tjenester } from "@/innhold/nettsted";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RingKnapp from "@/components/RingKnapp";
import Avdekk from "@/components/Avdekk";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const indekser = process.env.INDEKSER === "ja";
const basis = process.env.NEXT_PUBLIC_NETTADRESSE || firma.nettadresse;

export const metadata: Metadata = {
  metadataBase: new URL(basis),
  title: {
    default: `${firma.navn} | Murer og flislegger i Nordre Frogn`,
    template: `%s | ${firma.kortnavn}`,
  },
  description:
    "Larsen Mur og Flis AS bygger bad, legger fliser og gjør murarbeid. Sentralt godkjent, godkjent lærebedrift og gratis befaring. Holder til i Nordre Frogn.",
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: firma.navn,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: firma.navn }],
  },
  robots: indekser ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#16161d",
};

const strukturertData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: firma.navn,
  url: basis,
  telephone: firma.telefon,
  email: firma.epost,
  image: `${basis}/og.jpg`,
  logo: `${basis}/logo/logo-lys.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: firma.adresse,
    postalCode: firma.postnummer,
    addressLocality: firma.poststed,
    addressCountry: "NO",
  },
  founder: { "@type": "Person", name: firma.dagligLeder },
  identifier: { "@type": "PropertyValue", propertyID: "Organisasjonsnummer", value: firma.orgnr.replace(/\s/g, "") },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tjenester",
    itemListElement: tjenester.map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: t.tittel, description: t.kort },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="font-sans">
        <a
          href="#innhold"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2"
        >
          Hopp til innholdet
        </a>
        <Header />
        <main id="innhold">{children}</main>
        <Footer />
        <RingKnapp />
        <Avdekk />
        <noscript>
          <style>{`.vis{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturertData) }}
        />
      </body>
    </html>
  );
}
