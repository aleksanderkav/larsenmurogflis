import type { MetadataRoute } from "next";
import { firma } from "@/innhold/nettsted";

export default function robots(): MetadataRoute.Robots {
  const basis = process.env.NEXT_PUBLIC_NETTADRESSE || firma.nettadresse;
  // Stengt for søkemotorer til INDEKSER=ja settes i Vercel (når siden flyttes til det ekte domenet).
  if (process.env.INDEKSER !== "ja") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${basis}/sitemap.xml` };
}
