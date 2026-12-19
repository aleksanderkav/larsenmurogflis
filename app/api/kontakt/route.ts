import { Resend } from "resend";
import { firma } from "@/innhold/nettsted";

export const runtime = "nodejs";

const rens = (v: unknown, maks = 2000) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, maks) : "";

// Felt på én linje (navn, telefon og så videre) får aldri linjeskift, så de ikke kan lage ekstra e-posthoder.
const linje = (v: unknown, maks: number) => rens(v, maks).replace(/[\r\n\t]+/g, " ").trim();

// Enkel bremse: maks fem meldinger per IP-adresse i løpet av et kvarter.
const VINDU_MS = 15 * 60 * 1000;
const MAKS_PER_VINDU = 5;
const forsok = new Map<string, number[]>();

function forMange(ip: string) {
  const na = Date.now();
  const nylige = (forsok.get(ip) ?? []).filter((t) => na - t < VINDU_MS);
  nylige.push(na);
  forsok.set(ip, nylige);
  if (forsok.size > 5000) forsok.clear();
  return nylige.length > MAKS_PER_VINDU;
}

const MAKS_BYTES = 20_000;

const html = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  // Bare skjemaet på denne siden kan sende. Nettlesere sender alltid Origin på slike forespørsler.
  const origin = req.headers.get("origin");
  const vert = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  let sammeSted = false;
  try {
    sammeSted = !!origin && !!vert && new URL(origin).host === vert;
  } catch {}
  if (!sammeSted) {
    return Response.json({ melding: "Ugyldig forespørsel." }, { status: 403 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "ukjent";
  if (forMange(ip)) {
    return Response.json({ melding: "Du har sendt mange meldinger på kort tid. Ring oss, så tar vi det på telefon." }, { status: 429 });
  }

  let data: Record<string, unknown>;
  try {
    const raa = await req.text();
    if (raa.length > MAKS_BYTES) {
      return Response.json({ melding: "Meldingen er for lang." }, { status: 413 });
    }
    data = JSON.parse(raa);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("ikke et objekt");
  } catch {
    return Response.json({ melding: "Ugyldig forespørsel." }, { status: 400 });
  }

  // Robotfelle: feltet «nettside» er skjult for mennesker, og ingen fyller ut skjemaet på under tre sekunder.
  if (rens(data.nettside) || Number(data.brukteMs) < 3000) {
    return Response.json({ ok: true });
  }

  const navn = linje(data.navn, 120);
  const telefon = linje(data.telefon, 40);
  const epost = linje(data.epost, 160);
  const sted = linje(data.sted, 160);
  const tjeneste = linje(data.tjeneste, 80);
  const melding = rens(data.melding, 4000);

  if (!navn || !telefon || !melding) {
    return Response.json({ melding: "Fyll ut navn, telefon og en kort beskrivelse." }, { status: 422 });
  }
  if (epost && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost)) {
    return Response.json({ melding: "E-postadressen ser ikke riktig ut." }, { status: 422 });
  }

  const nokkel = process.env.RESEND_API_KEY;
  if (!nokkel) {
    return Response.json({ melding: "Skjemaet er ikke koblet til e-post ennå." }, { status: 503 });
  }

  const til = process.env.KONTAKT_TIL || firma.epost;
  const fra = process.env.KONTAKT_FRA || `Nettsiden <skjema@larsenmurogflis.no>`;

  const rader: [string, string][] = [
    ["Navn", navn],
    ["Telefon", telefon],
    ["E-post", epost || "Ikke oppgitt"],
    ["Sted", sted || "Ikke oppgitt"],
    ["Gjelder", tjeneste || "Ikke valgt"],
  ];

  const resend = new Resend(nokkel);
  const { error } = await resend.emails.send({
    from: fra,
    to: til.split(",").map((s) => s.trim()),
    replyTo: epost || undefined,
    subject: `Ny forespørsel: ${tjeneste || "befaring"} (${navn})`,
    text: `${rader.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${melding}\n`,
    html: `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#16161d">
      <h2 style="font-family:Georgia,serif;font-weight:500">Ny forespørsel fra nettsiden</h2>
      <table style="border-collapse:collapse">${rader
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 16px 4px 0;color:#5c5a63">${k}</td><td style="padding:4px 0"><strong>${html(v)}</strong></td></tr>`,
        )
        .join("")}</table>
      <p style="white-space:pre-wrap;margin-top:20px;padding:16px;background:#f3f0ea">${html(melding)}</p>
      <p style="color:#5c5a63">Ring tilbake: <a href="tel:${html(telefon.replace(/\s/g, ""))}">${html(telefon)}</a></p>
    </div>`,
  });

  if (error) {
    console.error("Resend-feil", error);
    return Response.json({ melding: "Meldingen ble ikke sendt. Ring oss, så tar vi det på telefon." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
