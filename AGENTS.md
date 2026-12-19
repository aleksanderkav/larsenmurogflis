# Regler for denne nettsiden

Les dette før du endrer noe. Nettsiden er for Larsen Mur og Flis AS. Den som ber om endringer er Sindre Larsen, daglig leder. Forklar kort og på enkel norsk hva du har gjort.

- All tekst bor i `innhold/nettsted.ts`. Endre tekst der, ikke i komponentene, med mindre oppgaven krever det.
- Skriv norsk bokmål. Ingen lange tankestreker. Overskrifter har stor forbokstav bare i første ord.
- Ikke finn på fakta. Godkjenninger, sertifikater, priser, garantier, årstall og kundeutsagn kommer bare inn når Sindre har oppgitt dem.
- «Fra våre jobber» (`prosjekter`) viser bare ekte bilder fra egne jobber, lagret i `public/bilder/prosjekter/`. KI-bilder hører til i `public/bilder/illustrasjon/` og skal aldri vises som egne jobber.
- Nye bilder: stående 3:4 i galleriet, under 1 MB, filnavn med små bokstaver og bindestrek.
- Før du lager en pull request: kjør `npm run sjekk` og `npm run build`. Begge må gå gjennom.
- Ikke rør `.env`-filer, nøkler, Vercel-oppsettet, `INDEKSER`, `NEXT_PUBLIC_NETTADRESSE` eller robots-oppsettet. Siden ligger på https://larsenmurogflis.sealx.io til den flyttes til larsenmurogflis.no.
- Ikke legg til nye pakker uten at oppgaven krever det. Hold endringen liten.
- Repoet er offentlig. Legg aldri inn nøkler, passord, personnummer eller kundeopplysninger i filene.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
