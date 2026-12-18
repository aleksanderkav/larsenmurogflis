// Enkel kontroll før publisering: kjør «npm run sjekk».
// 1. Alle bilder som innhold/nettsted.ts peker på, finnes i public/.
// 2. Ingen lange eller korte tankestreker i teksten. Vi bruker punktum, komma eller kolon.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const rot = new URL("..", import.meta.url).pathname;
let feil = 0;

const innhold = readFileSync(join(rot, "innhold/nettsted.ts"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
for (const [, sti] of innhold.matchAll(/"(\/bilder\/[^"]+)"/g)) {
  if (!existsSync(join(rot, "public", sti))) {
    console.error(`Mangler bilde: public${sti}`);
    feil++;
  }
}

function filer(mappe) {
  return readdirSync(mappe).flatMap((navn) => {
    const full = join(mappe, navn);
    return statSync(full).isDirectory() ? filer(full) : [full];
  });
}
for (const fil of [...filer(join(rot, "app")), ...filer(join(rot, "components")), join(rot, "innhold/nettsted.ts")]) {
  if (!/\.(tsx?|css)$/.test(fil)) continue;
  readFileSync(fil, "utf8")
    .split("\n")
    .forEach((linje, i) => {
      if (/[\u2013\u2014]/.test(linje)) {
        console.error(`Tankestrek i ${fil.replace(rot, "")}:${i + 1}`);
        feil++;
      }
    });
}

if (feil) {
  console.error(`\n${feil} feil funnet.`);
  process.exit(1);
}
console.log("Alt ser bra ut.");
