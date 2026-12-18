"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Toner inn elementer med klassen «vis» når de kommer inn i bildet.
export default function Avdekk() {
  const sti = usePathname();
  useEffect(() => {
    const elementer = document.querySelectorAll<HTMLElement>(".vis:not(.synlig)");
    if (!("IntersectionObserver" in window)) {
      elementer.forEach((e) => e.classList.add("synlig"));
      return;
    }
    const obs = new IntersectionObserver(
      (oppforinger) => {
        oppforinger.forEach((o) => {
          if (o.isIntersecting) {
            o.target.classList.add("synlig");
            obs.unobserve(o.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    elementer.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [sti]);
  return null;
}
