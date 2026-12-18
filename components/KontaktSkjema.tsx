"use client";

import { useRef, useState } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { firma, tjenester } from "@/innhold/nettsted";

type Status = "klar" | "sender" | "sendt" | "feil";

const felt =
  "w-full rounded-sm border border-grafitt/15 bg-white px-4 py-3.5 text-[1rem] text-grafitt placeholder:text-bly/60 outline-none transition focus:border-rod focus:ring-4 focus:ring-rod/10";

export default function KontaktSkjema({ forvalgt = "" }: { forvalgt?: string }) {
  const [status, setStatus] = useState<Status>("klar");
  const [feilmelding, setFeilmelding] = useState("");
  const startet = useRef(Date.now());

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const skjema = e.currentTarget;
    const data = Object.fromEntries(new FormData(skjema).entries()) as Record<string, string>;
    setStatus("sender");
    setFeilmelding("");

    try {
      const svar = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, brukteMs: Date.now() - startet.current }),
      });
      if (svar.ok) {
        setStatus("sendt");
        skjema.reset();
        return;
      }
      if (svar.status === 503) {
        // Skjemaet er ikke koblet til e-post ennå: åpne e-postprogrammet med teksten ferdig utfylt.
        const emne = `Forespørsel fra nettsiden: ${data.tjeneste || "befaring"}`;
        const tekst = [
          data.melding,
          "",
          `Navn: ${data.navn}`,
          `Telefon: ${data.telefon}`,
          data.sted ? `Sted: ${data.sted}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        window.location.href = `mailto:${firma.epost}?subject=${encodeURIComponent(emne)}&body=${encodeURIComponent(tekst)}`;
        setStatus("klar");
        return;
      }
      const json = await svar.json().catch(() => ({}));
      setFeilmelding(json.melding || "Noe gikk galt. Prøv igjen, eller ring oss.");
      setStatus("feil");
    } catch {
      setFeilmelding("Fikk ikke kontakt. Sjekk nettet, eller ring oss.");
      setStatus("feil");
    }
  }

  if (status === "sendt") {
    return (
      <div className="rounded-sm border border-grafitt/10 bg-white p-8 sm:p-10" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-rod text-white">
          <Check className="size-6" />
        </span>
        <h3 className="mt-6 font-display text-3xl">Takk, vi har fått meldingen.</h3>
        <p className="mt-3 text-bly">
          Vi tar kontakt så snart vi kan. Haster det, ring oss på{" "}
          <a className="font-semibold text-grafitt underline decoration-rod underline-offset-4" href={`tel:${firma.telefonLenke}`}>
            {firma.telefon}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Navn</span>
          <input name="navn" required autoComplete="name" className={felt} placeholder="Ola Nordmann" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Telefon</span>
          <input name="telefon" required type="tel" autoComplete="tel" inputMode="tel" className={felt} placeholder="900 00 000" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            E-post <span className="font-normal text-bly">(valgfritt)</span>
          </span>
          <input name="epost" type="email" autoComplete="email" className={felt} placeholder="navn@epost.no" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Hvor er jobben? <span className="font-normal text-bly">(valgfritt)</span>
          </span>
          <input name="sted" autoComplete="address-level2" className={felt} placeholder="Sted eller adresse" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Hva gjelder det?</span>
        <select name="tjeneste" defaultValue={forvalgt} className={`${felt} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%2316161d%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:12px_8px] bg-[right_1.1rem_center] bg-no-repeat pr-10`}>
          <option value="">Velg type jobb</option>
          {tjenester.map((t) => (
            <option key={t.slug} value={t.tittel}>
              {t.tittel}
            </option>
          ))}
          <option value="Annet">Annet</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Fortell kort om jobben</span>
        <textarea
          name="melding"
          required
          rows={5}
          className={`${felt} resize-y`}
          placeholder="For eksempel: Vil pusse opp badet, ca. 6 kvm. Ønsker befaring i løpet av våren."
        />
      </label>

      {/* Felle for roboter. Mennesker ser ikke dette feltet. */}
      <label className="absolute left-[-9999px]" aria-hidden="true">
        Nettside
        <input name="nettside" tabIndex={-1} autoComplete="off" />
      </label>

      {status === "feil" && (
        <p className="rounded-sm bg-rod/10 px-4 py-3 text-sm text-rod-mork" role="alert">
          {feilmelding}
        </p>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sender"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-rod px-7 py-4 font-semibold text-white transition hover:bg-rod-mork disabled:opacity-60"
        >
          {status === "sender" ? <LoaderCircle className="size-5 animate-spin" /> : <Send className="size-4" />}
          {status === "sender" ? "Sender" : "Send forespørsel"}
        </button>
        <p className="text-sm text-bly">
          Vi bruker opplysningene bare til å svare deg.{" "}
          <a href="/personvern" className="underline underline-offset-4">
            Personvern
          </a>
        </p>
      </div>
    </form>
  );
}
