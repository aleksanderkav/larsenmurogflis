import type { MetadataRoute } from "next";
import { firma, tjenester } from "@/innhold/nettsted";

export default function sitemap(): MetadataRoute.Sitemap {
  const basis = process.env.NEXT_PUBLIC_NETTADRESSE || firma.nettadresse;
  const sider = ["", "/tjenester", "/om-oss", "/jobb", "/kontakt", "/personvern"];
  return [
    ...sider.map((s) => ({ url: `${basis}${s}`, changeFrequency: "monthly" as const, priority: s === "" ? 1 : 0.7 })),
    ...tjenester.map((t) => ({ url: `${basis}/tjenester/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
