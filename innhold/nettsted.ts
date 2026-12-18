/**
 * ALT INNHOLD PÅ NETTSIDEN BOR I DENNE FILA.
 *
 * Slik endrer du tekst:
 * 1. Åpne fila på GitHub og trykk på blyanten (Edit).
 * 2. Endre teksten mellom anførselstegnene "...". La resten stå.
 * 3. Trykk "Commit changes". Nettsiden oppdateres av seg selv etter et par minutter.
 *
 * Bilder ligger i mappa public/bilder. Bytter du et bilde, behold samme filnavn,
 * eller endre stien her (for eksempel "/bilder/prosjekter/mitt-bad.jpg").
 *
 * Går noe galt, blir den forrige versjonen av siden liggende ute. Ingenting blir borte.
 */

export const firma = {
  navn: "Larsen Mur og Flis AS",
  kortnavn: "Larsen Mur & Flis",
  dagligLeder: "Sindre Larsen",
  telefon: "+47 458 64 094",
  telefonLenke: "+4745864094",
  epost: "sindre@larsenmurogflis.no",
  adresse: "Brevikveien 28",
  postnummer: "1455",
  poststed: "Nordre Frogn",
  orgnr: "932 025 337",
  facebook: "",
  instagram: "",
  // Nettadressen siden skal ha når den er i drift.
  nettadresse: "https://larsenmurogflis.no",
};

// Godkjenninger som er hentet fra offentlige registre (desember 2026).
export const godkjenninger = [
  {
    tittel: "Sentralt godkjent",
    tekst:
      "Godkjent av Direktoratet for byggkvalitet som utførende for murarbeid i tiltaksklasse 1. Gyldig til 18.10.2027.",
    kilde: "https://sgregister.dibk.no/enterprises/932025337",
  },
  {
    tittel: "Godkjent lærebedrift",
    tekst:
      "Godkjent lærebedrift i murer- og flisleggerfaget, tilknyttet opplæringskontoret Murmesternes Forening.",
    kilde: "https://utdanning.no/finnlarebedrift/bedrift/932025337/",
  },
  {
    tittel: "Registrert og MVA-pliktig",
    tekst: "Aksjeselskap i Enhetsregisteret og Merverdiavgiftsregisteret, org.nr. 932 025 337.",
    kilde: "https://data.brreg.no/enhetsregisteret/oppslag/enheter/932025337",
  },
];

export const forside = {
  merkelapp: "Murer og flislegger i Nordre Frogn",
  tittel: "Mur og flis, gjort skikkelig.",
  ingress:
    "Vi bygger bad, legger fliser og gjør murarbeid som skal vare. Sentralt godkjent, godkjent lærebedrift og gratis befaring.",
  knappPrimar: "Bestill gratis befaring",
  knappSekundar: "Ring oss",
  tillit: ["Sentralt godkjent", "Godkjent lærebedrift", "6 ansatte", "Gratis befaring"],
};

export type Tjeneste = {
  slug: string;
  tittel: string;
  kort: string;
  ingress: string;
  punkter: string[];
  bilde: string;
  bildetekst: string;
  ekteBilder?: { src: string; tekst: string }[];
};

export const tjenester: Tjeneste[] = [
  {
    slug: "bad-og-vatrom",
    tittel: "Bad og våtrom",
    kort: "Fra membran til siste fuge, i riktig rekkefølge.",
    ingress:
      "Et bad skal tåle vann hver dag i mange år. Det avgjøres av det du ikke ser: fall mot sluk, tett membran og riktig lim. Vi tar hele jobben fra underlag til ferdig flislagt rom.",
    punkter: [
      "Avretting og fall mot sluk",
      "Membransmøring av gulv og vegger",
      "Flislegging av gulv og vegger",
      "Nisjer, benker og innkassinger i flis",
      "Fuging og silikon til slutt",
    ],
    bilde: "/bilder/illustrasjon/hero-bad.jpg",
    bildetekst: "Illustrasjon av ferdig bad",
    ekteBilder: [
      { src: "/bilder/prosjekter/bad-marmor.jpg", tekst: "Vegger i marmorlook og gulv i fiskebein" },
      { src: "/bilder/prosjekter/membran-bad.jpg", tekst: "Membran på plass før flisen" },
    ],
  },
  {
    slug: "flislegging",
    tittel: "Flislegging",
    kort: "Gulv og vegger, store formater og mønster.",
    ingress:
      "Vi legger fliser på gulv og vegger i bad, kjøkken, gang og kjeller. Store formater, fiskebein eller klassisk rutemønster: planlegging av fugene gjør at resultatet blir rolig og rett.",
    punkter: [
      "Gulv og vegger innendørs",
      "Storformat, fiskebein og mønster",
      "Kjøkkenvegger og ganger",
      "Flis over varmekabler",
      "Riktig lim og underlag for hver flis",
    ],
    bilde: "/bilder/illustrasjon/flislegging.jpg",
    bildetekst: "Illustrasjon av flislegging",
    ekteBilder: [
      { src: "/bilder/prosjekter/fiskebeinsgulv.jpg", tekst: "Fiskebeinsmønster på gulvet" },
    ],
  },
  {
    slug: "murarbeid",
    tittel: "Murarbeid",
    kort: "Murvegger, grunnmur, peiser og piper.",
    ingress:
      "Solid murarbeid som står i generasjoner. Vi murer vegger, grunnmurer og støttemurer, og bygger peiser og piper som både fungerer og ser bra ut.",
    punkter: [
      "Grunnmur og blokkvegger",
      "Peiser, ildsteder og piper",
      "Murvegger inne og ute",
      "Ombygging og tilpasning av eksisterende mur",
    ],
    bilde: "/bilder/illustrasjon/murarbeid.jpg",
    bildetekst: "Illustrasjon av murarbeid",
    ekteBilder: [{ src: "/bilder/prosjekter/grunnmur.jpg", tekst: "Grunnmur i blokk" }],
  },
  {
    slug: "membransmoring",
    tittel: "Membransmøring",
    kort: "Vanntett der det betyr noe.",
    ingress:
      "Membranen er det som holder vannet ute av konstruksjonen. Vi smører membran i riktig tykkelse, forsterker hjørner og gjennomføringer, og tetter rundt sluk og rør.",
    punkter: [
      "Våtrom og dusjsoner",
      "Forsterkning i hjørner og overganger",
      "Tetting rundt sluk og rørgjennomføringer",
      "Tørketid før flisen legges",
    ],
    bilde: "/bilder/illustrasjon/membran.jpg",
    bildetekst: "Illustrasjon av membran i våtrom",
    ekteBilder: [
      { src: "/bilder/prosjekter/membran-rom.jpg", tekst: "Membran smurt på gulv og vegg" },
    ],
  },
  {
    slug: "stop-og-avretting",
    tittel: "Støp og avretting",
    kort: "Plane gulv og riktig fall.",
    ingress:
      "Et godt flisgulv starter med et plant underlag. Vi støper og avretter gulv, også over varmekabler, og lager fall mot sluk der det trengs.",
    punkter: [
      "Avretting av gulv",
      "Støp over varmekabler",
      "Fall mot sluk i våtrom",
      "Påstøp og utbedring av ujevne gulv",
    ],
    bilde: "/bilder/illustrasjon/avretting.jpg",
    bildetekst: "Illustrasjon av avretting",
    ekteBilder: [
      { src: "/bilder/prosjekter/avretting-varmekabler.jpg", tekst: "Avretting over varmekabler" },
    ],
  },
  {
    slug: "fuging",
    tittel: "Fuging",
    kort: "Jevne, tette og holdbare fuger.",
    ingress:
      "Fugen er det første øyet ser og det første som slites. Vi fuger nye flater og fornyer gamle fuger, så flisene ser nye ut igjen.",
    punkter: [
      "Fuging av nye flisflater",
      "Utskifting av gamle og misfargede fuger",
      "Silikon i hjørner og overganger",
      "Valg av farge og type fugemasse",
    ],
    bilde: "/bilder/illustrasjon/fuging.jpg",
    bildetekst: "Illustrasjon av fuging",
  },
  {
    slug: "fasadepuss",
    tittel: "Fasadepuss",
    kort: "Pusset fasade som tåler norsk vær.",
    ingress:
      "Vi pusser fasader og grunnmurer, og reparerer puss som har sprukket eller løsnet. Riktig puss og riktig utførelse gir en flate som tåler regn og frost.",
    punkter: [
      "Puss på nye murflater",
      "Pussing av grunnmur",
      "Reparasjon av sprekker og løs puss",
      "Ferdig overflate klar for maling",
    ],
    bilde: "/bilder/illustrasjon/fasade.jpg",
    bildetekst: "Illustrasjon av pusset fasade",
  },
  {
    slug: "terrasse-og-uteplass",
    tittel: "Terrasser og uteplasser",
    kort: "Flis ute som tåler frost.",
    ingress:
      "Flis ute krever andre materialer og mer omtanke enn inne. Vi legger fliser på terrasser, trapper og uteplasser med fall og underlag som tåler frost og vann.",
    punkter: [
      "Terrasser og balkonger",
      "Utetrapper",
      "Frostsikre fliser og lim",
      "Fall som leder vannet bort",
    ],
    bilde: "/bilder/illustrasjon/terrasse.jpg",
    bildetekst: "Illustrasjon av flislagt terrasse",
  },
  {
    slug: "reparasjon-og-vedlikehold",
    tittel: "Reparasjon og vedlikehold",
    kort: "Sprekker, løse fliser og slitt mur.",
    ingress:
      "Små skader blir store hvis de får stå. Vi reparerer murverk, trapper, løse og sprukne fliser, og ser etter årsaken så skaden ikke kommer tilbake.",
    punkter: [
      "Murreparasjoner ute og inne",
      "Utbedring av trapper og murkanter",
      "Bytte av løse eller sprukne fliser",
      "Vurdering av årsak på befaring",
    ],
    bilde: "/bilder/illustrasjon/trapp.jpg",
    bildetekst: "Illustrasjon av utbedret trapp",
  },
];

// Ekte bilder fra jobbene (fra den gamle nettsiden). Legg gjerne til flere.
export const prosjekter = [
  { src: "/bilder/prosjekter/bad-marmor.jpg", tittel: "Bad i marmorlook", tekst: "Store veggfliser i marmorlook, gulv i fiskebein." },
  { src: "/bilder/prosjekter/fiskebeinsgulv.jpg", tittel: "Fiskebein på gulvet", tekst: "Lyse fliser lagt i fiskebeinsmønster." },
  { src: "/bilder/prosjekter/avretting-varmekabler.jpg", tittel: "Avretting over varmekabler", tekst: "Underlaget gjøres klart for flis." },
  { src: "/bilder/prosjekter/membran-bad.jpg", tittel: "Membran i bad", tekst: "Membran på gulv, forsterket i overganger." },
  { src: "/bilder/prosjekter/grunnmur.jpg", tittel: "Grunnmur", tekst: "Blokkvegger murt opp på byggeplass." },
  { src: "/bilder/prosjekter/membran-rom.jpg", tittel: "Våtrom under arbeid", tekst: "Membran og sluk på plass før flisen." },
];

// Lagene i et bad, vist ved siden av illustrasjonen.
export const lag = [
  { navn: "Underlag og fall", tekst: "Gulvet avrettes og får fall mot sluket, så vannet alltid renner riktig vei." },
  { navn: "Membran", tekst: "Et vanntett sjikt på gulv og vegger. Hjørner, sluk og rør forsterkes ekstra." },
  { navn: "Flislim", tekst: "Riktig lim for flisen og underlaget, lagt med full dekning under flisen." },
  { navn: "Flis", tekst: "Flisene legges etter en plan for fugene, så kuttene havner der de syns minst." },
  { navn: "Fuge og silikon", tekst: "Fugene tetter flaten. Silikon tar bevegelsen i hjørner og overganger." },
];

export const prosess = [
  { tittel: "Ta kontakt", tekst: "Ring, send e-post eller fyll ut skjemaet. Fortell kort hva du ønsker å få gjort." },
  { tittel: "Gratis befaring", tekst: "Vi kommer og ser på jobben, måler opp og svarer på spørsmålene dine." },
  { tittel: "Tilbud", tekst: "Du får et tilbud som beskriver hva som skal gjøres." },
  { tittel: "Utførelse", tekst: "Fagfolk gjør jobben, lag for lag og i riktig rekkefølge." },
];

export const omOss = {
  tittel: "Et fagfirma med papirene i orden",
  avsnitt: [
    "Larsen Mur og Flis AS ledes av Sindre Larsen og holder til i Nordre Frogn. Vi gjør murarbeid og flislegging, fra nye bad og flisgulv til grunnmurer og peiser.",
    "Firmaet er sentralt godkjent for murarbeid. Det betyr at Direktoratet for byggkvalitet har kontrollert at den faglige ledelsen har fagbrev og relevant praksis.",
    "Vi er også godkjent lærebedrift i murer- og flisleggerfaget. Vi lærer opp nye fagfolk, og det stiller krav til hvordan vi jobber hver dag.",
  ],
};

export const jobb = {
  tittel: "Vil du jobbe hos oss?",
  ingress:
    "Vi er et firma i vekst og ser etter flere dyktige murere og flisleggere som vil være med videre.",
  vi_ser_etter: [
    "Har fagstolthet og leverer arbeid av høy kvalitet",
    "Er strukturert, pålitelig og løsningsorientert",
    "Trives med ansvar og vil utvikle deg",
    "Har erfaring fra murer- eller flisarbeid",
  ],
  vi_tilbyr: [
    "Spennende prosjekter",
    "Et godt arbeidsmiljø",
    "Muligheten til å vokse sammen med en bedrift i utvikling",
    "Godkjent lærebedrift, også for deg som vil ta fagbrev",
  ],
  soknad: "Send søknad og CV til sindre@larsenmurogflis.no. Vi behandler søknader fortløpende.",
};

export const sporsmal = [
  {
    sporsmal: "Er befaringen gratis?",
    svar: "Ja. Vi kommer gjerne og ser på jobben før du bestemmer deg.",
  },
  {
    sporsmal: "Hva betyr det at dere er sentralt godkjent?",
    svar:
      "Direktoratet for byggkvalitet har godkjent firmaet som utførende for murarbeid i tiltaksklasse 1. De har kontrollert at den faglige ledelsen har fagbrev og relevant praksis. Godkjenningen kan sjekkes i det offentlige registeret.",
  },
  {
    sporsmal: "Hvor holder dere til?",
    svar:
      "Vi holder til i Brevikveien 28 i Nordre Frogn. Ring oss, så sier vi raskt om vi kan ta jobben der du bor.",
  },
  {
    sporsmal: "Tar dere både små og store jobber?",
    svar:
      "Fortell oss hva du trenger, så finner vi ut av det sammen. Mange jobber starter med en kort samtale på telefon.",
  },
  {
    sporsmal: "Tar dere lærlinger?",
    svar:
      "Ja, vi er godkjent lærebedrift i murer- og flisleggerfaget. Send oss gjerne en e-post om du er interessert.",
  },
];

// Inspirasjonsbilder. Dette er illustrasjoner, ikke bilder fra egne jobber.
export const inspirasjon = [
  { src: "/bilder/illustrasjon/hyttebad.jpg", tekst: "Hyttebad med mørke fliser" },
  { src: "/bilder/illustrasjon/peis.jpg", tekst: "Peis kledd i skifer" },
  { src: "/bilder/illustrasjon/kjokken.jpg", tekst: "Kjøkkenvegg i blank flis" },
  { src: "/bilder/illustrasjon/fiskebein.jpg", tekst: "Fiskebein under arbeid" },
  { src: "/bilder/illustrasjon/terrasse.jpg", tekst: "Terrasse med utefliser" },
  { src: "/bilder/illustrasjon/gang.jpg", tekst: "Storformat gjennom hele etasjen" },
];
