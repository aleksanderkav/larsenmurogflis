import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Sidetopp } from "@/components/Blokker";

export default function IkkeFunnet() {
  return (
    <Sidetopp
      merkelapp="404"
      tittel="Her mangler det en flis."
      ingress="Siden du leter etter finnes ikke. Kanskje den er flyttet?"
      bilde="/bilder/illustrasjon/fuging.jpg"
    >
      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-rod px-7 py-4 font-semibold text-white transition hover:bg-rod-mork"
      >
        Til forsiden <ArrowRight className="size-4" aria-hidden />
      </Link>
    </Sidetopp>
  );
}
