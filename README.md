# Larsen Mur og Flis AS, nettsiden

Nettsiden til Larsen Mur og Flis AS. Bygget med Next.js og Tailwind, publisert på Vercel.
Hver endring som lagres her på GitHub, publiseres automatisk.

## Slik endrer du tekst

All tekst bor i én fil: [`innhold/nettsted.ts`](innhold/nettsted.ts).

1. Åpne fila her på GitHub og trykk på blyanten (Edit).
2. Endre teksten mellom anførselstegnene `"..."`. La resten stå som det er.
3. Trykk **Commit changes**. Siden er oppdatert etter et par minutter.

Feiler oppdateringen, blir den forrige versjonen liggende ute. Ingenting blir borte.

## Endre siden med Codex i ChatGPT

Du kan også be Codex gjøre endringene for deg. Det krever ChatGPT Plus eller høyere.

1. Gå til chatgpt.com, start en ny oppgave og velg **Work in → Cloud**.
2. Første gang: åpne **Select environment → Create environment**, velg repoet `larsenmurogflis` (trykk **Connect GitHub** hvis du blir spurt) og trykk **Get started**, så **Publish**.
3. Skriv hva du vil ha endret, med vanlige ord.
4. Se over endringene og lag en pull request. Trykk **Merge pull request** på GitHub, så er siden oppdatert etter et par minutter.

Codex skal lese `AGENTS.md` før den endrer noe.

## Slik bytter eller legger du til bilder

- Ekte bilder fra jobbene ligger i `public/bilder/prosjekter/`.
- Inspirasjonsbilder ligger i `public/bilder/illustrasjon/`. De er laget med KI og vises aldri under «Fra våre jobber».
- Last opp et bilde med **Add file → Upload files** i riktig mappe, og legg det inn i `prosjekter` i `innhold/nettsted.ts`.
- Stående bilder (3:4) passer best i galleriet. Hold bildene under 1 MB.

Jo flere ekte bilder fra egne jobber, jo bedre. De kan gjerne erstatte inspirasjonsbildene etter hvert.

## Kontaktskjemaet

Skjemaet sender e-post med [Resend](https://resend.com) når disse er satt i Vercel (Settings → Environment Variables):

| Navn | Hva |
| --- | --- |
| `RESEND_API_KEY` | Nøkkel fra Resend |
| `KONTAKT_TIL` | Hvem som får henvendelsene (standard: sindre@larsenmurogflis.no) |
| `KONTAKT_FRA` | Avsender, på et domene som er verifisert i Resend |

Uten nøkkel åpner skjemaet e-postprogrammet til den besøkende med teksten ferdig utfylt, så ingen henvendelser går tapt.

## Når siden flyttes til larsenmurogflis.no

Siden er stengt for Google så lenge den ligger på en midlertidig adresse. Ved lansering:

1. Legg til domenet i Vercel (Settings → Domains) og pek DNS dit.
2. Sett `INDEKSER=ja` i Vercel.
3. Fjern `NEXT_PUBLIC_NETTADRESSE` (eller sett den til `https://larsenmurogflis.no`), og deploy på nytt.

Midlertidig adresse: https://larsenmurogflis.sealx.io

## Sikkerhet

Repoet er offentlig. Alle kan lese koden, men bare de som er invitert kan endre den.

- Legg aldri inn passord, nøkler eller kundeopplysninger i filene. Nøkler hører hjemme i Vercel (Settings → Environment Variables).
- GitHub stopper opplastinger som inneholder kjente nøkler, og `main` kan ikke slettes eller skrives over.

## For utviklere

```bash
npm install
npm run dev      # http://localhost:3517
npm run sjekk    # sjekker at bildene finnes og at teksten er uten tankestreker
npm run build
```

- `app/` sider og ruter, `components/` byggeklosser, `innhold/` all tekst.
- Farger og skrift ligger i `app/globals.css`.
