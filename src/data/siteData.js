import {
  AlertTriangle,
  BookOpen,
  Flame,
  Globe2,
  GraduationCap,
  Layers3,
  Map,
  ShieldAlert,
  ThermometerSun,
  Users,
  Waves,
  Wheat,
} from "lucide-react";

export const categories = [
  "Tutte",
  "Guerre",
  "Economia",
  "Clima",
  "Sanità",
  "Fame",
  "Migrazioni",
  "Geopolitica",
  "Società",
];

export const metrics = [
  {
    value: "239M",
    label: "persone con bisogni umanitari nel 2026",
    hint: "OCHA, Global Humanitarian Overview 2026",
    icon: Users,
  },
  {
    value: "117,3M",
    label: "persone forzatamente sfollate a metà 2025",
    hint: "UNHCR, Mid-Year Trends 2025",
    icon: Map,
  },
  {
    value: "266M",
    label: "persone in insicurezza alimentare acuta nel 2025",
    hint: "Global Report on Food Crises 2026",
    icon: Wheat,
  },
  {
    value: "2015–2025",
    label: "gli 11 anni più caldi mai registrati",
    hint: "WMO, State of the Global Climate 2025",
    icon: ThermometerSun,
  },
];

export const chapters = [
  { n: "01", title: "Capire", text: "Definizione, cause, conseguenze e parole chiave." },
  { n: "02", title: "Confrontare", text: "Crisi storiche e crisi contemporanee lette insieme." },
  { n: "03", title: "Indagare", text: "Dati, fonti, mappe concettuali e domande guida." },
  { n: "04", title: "Raccontare", text: "Taglio giornalistico, ritmo cinematografico e chiarezza scolastica." },
];

export const crisisMechanism = [
  {
    title: "Scintilla",
    text: "L’evento visibile: invasione, crollo finanziario, pandemia, siccità, rivolta o embargo.",
    icon: Flame,
  },
  {
    title: "Cause profonde",
    text: "Le tensioni accumulate: disuguaglianze, istituzioni fragili, dipendenza energetica, rivalità geopolitiche.",
    icon: Layers3,
  },
  {
    title: "Effetti a catena",
    text: "La crisi passa da un settore all’altro: prezzi, salute, scuola, lavoro, migrazioni, sicurezza.",
    icon: Waves,
  },
  {
    title: "Risposta",
    text: "Diplomazia, aiuti, riforme, protezione civile, informazione, cooperazione internazionale.",
    icon: ShieldAlert,
  },
];

export const timeline = [
  { year: "1929", title: "Crollo di Wall Street", type: "Economia", text: "La finanza privata innesca una crisi sociale globale." },
  { year: "1939", title: "Seconda guerra mondiale", type: "Guerre", text: "La crisi diplomatica e ideologica diventa guerra totale." },
  { year: "1962", title: "Missili a Cuba", type: "Geopolitica", text: "Il mondo sfiora lo scontro nucleare." },
  { year: "1973", title: "Shock petrolifero", type: "Economia", text: "Energia, inflazione e geopolitica si fondono." },
  { year: "2008", title: "Finanza globale", type: "Economia", text: "Interconnessione bancaria e debito pubblico cambiano la politica." },
  { year: "2020", title: "COVID-19", type: "Sanità", text: "La salute pubblica diventa sicurezza globale." },
  { year: "2022", title: "Invasione dell’Ucraina", type: "Guerre", text: "Una guerra regionale altera prezzi, energia e alleanze." },
  { year: "2023", title: "Gaza e Sudan", type: "Fame", text: "Guerre e fame mostrano la fragilità del sistema umanitario." },
  { year: "2026", title: "Policrisi contemporanea", type: "Clima", text: "Più crisi simultanee si alimentano a vicenda." },
];

export const glossary = [
  ["Crisi", "Momento di rottura in cui un sistema non riesce più a funzionare come prima."],
  ["Policrisi", "Situazione in cui più crisi diverse si intrecciano e si rafforzano tra loro."],
  ["Sfollato interno", "Persona costretta a fuggire ma rimasta entro i confini del proprio Stato."],
  ["Rifugiato", "Persona che fugge dal proprio paese per guerra, persecuzione o gravi violazioni dei diritti."],
  ["Insicurezza alimentare acuta", "Condizione in cui una persona non riesce ad accedere a cibo sufficiente in modo immediato e sicuro."],
  ["Diritto umanitario", "Insieme di regole che cercano di limitare gli effetti della guerra su civili e combattenti."],
  ["Resilienza", "Capacità di resistere, adattarsi e riprendersi dopo uno shock."],
  ["Disinformazione", "Diffusione intenzionale o sistematica di informazioni false o fuorvianti."],
];

export const sourceList = [
  "OCHA — Global Humanitarian Overview 2026",
  "UNHCR — Mid-Year Trends 2025",
  "WMO — State of the Global Climate 2025",
  "Copernicus Climate Change Service — Global Climate Highlights 2025",
  "World Bank — International Debt Report 2025",
  "Global Network Against Food Crises — Global Report on Food Crises 2026",
  "ONU, OMS, FAO, UNICEF, IPCC — per schede tematiche e aggiornamenti",
];

export const mapNodes = [
  { label: "Guerra", x: "12%", y: "28%", pulse: true },
  { label: "Fame", x: "36%", y: "17%", pulse: false },
  { label: "Clima", x: "68%", y: "28%", pulse: true },
  { label: "Debito", x: "82%", y: "60%", pulse: false },
  { label: "Migrazioni", x: "45%", y: "72%", pulse: true },
  { label: "Sanità", x: "20%", y: "62%", pulse: false },
];

export const styleBadges = [
  { icon: GraduationCap, title: "Scolastico", text: "Spiega concetti, parole chiave, cause e collegamenti interdisciplinari." },
  { icon: BookOpen, title: "Giornalistico", text: "Usa titoli, aperture, dati, domande e fonti verificabili." },
  { icon: Globe2, title: "Cinematografico", text: "Racconta la storia con ritmo, atmosfera visiva e capitoli narrativi." },
  { icon: AlertTriangle, title: "Contemporaneo", text: "Mostra la policrisi attuale come rete di crisi collegate." },
];
