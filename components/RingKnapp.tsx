import Link from "next/link";
import { Phone } from "lucide-react";
import { firma } from "@/innhold/nettsted";

// Fast knapperad nederst på mobil, så det alltid er ett trykk til å ringe.
export default function RingKnapp() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-kritt/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${firma.telefonLenke}`}
          className="flex items-center justify-center gap-2 rounded-full border border-grafitt/15 bg-white py-3 text-[0.95rem] font-semibold text-grafitt"
        >
          <Phone className="size-4 text-rod" aria-hidden /> Ring oss
        </a>
        <Link
          href="/kontakt"
          className="flex items-center justify-center rounded-full bg-rod py-3 text-[0.95rem] font-semibold text-white"
        >
          Gratis befaring
        </Link>
      </div>
    </div>
  );
}
