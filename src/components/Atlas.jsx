import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeInfo, BookOpen, ChevronDown, FileText, GraduationCap, MessageSquareQuote, Newspaper, Search, Waves } from "lucide-react";
import { crises } from "../data/crises";
import { categories } from "../data/siteData";
import { cn } from "../utils/cn";
import SectionTitle from "./SectionTitle";

function Pill({ children, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-all duration-300",
        active
          ? "border-white bg-white text-slate-950 shadow-lg shadow-white/10"
          : "border-white/10 bg-white/5 text-slate-300 hover:border-white/30 hover:bg-white/10"
      )}
    >
      {children}
    </button>
  );
}

function SeverityBar({ value }) {
  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>Indice di impatto narrativo</span>
        <span>{value}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-500 to-rose-500"
        />
      </div>
    </div>
  );
}

function CrisisCard({ crisis, selected, onClick }) {
  const Icon = crisis.icon;
  return (
    <motion.button
      layout
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={cn(
        "group w-full rounded-3xl border p-5 text-left transition-all duration-300",
        selected
          ? "border-amber-300/60 bg-amber-300/10 shadow-2xl shadow-amber-900/20"
          : "border-white/10 bg-white/[0.045] hover:border-white/25 hover:bg-white/[0.075]"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-2xl bg-white/10 p-3 text-amber-200">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">
          {crisis.category}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-white">{crisis.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{crisis.period}</p>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">{crisis.lead}</p>
      <SeverityBar value={crisis.severity} />
    </motion.button>
  );
}

function DetailPanel({ crisis }) {
  const Icon = crisis.icon;
  return (
    <motion.div
      key={crisis.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="sticky top-6 rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl"
    >
      <div className="flex items-start gap-4">
        <div className="rounded-3xl bg-gradient-to-br from-amber-300 to-rose-500 p-4 text-slate-950">
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <div className="text-sm uppercase tracking-[0.3em] text-amber-200">dossier aperto</div>
          <h2 className="mt-2 text-3xl font-black text-white">{crisis.title}</h2>
          <p className="mt-2 text-sm text-slate-400">{crisis.region} · {crisis.period}</p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-black/25 p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-rose-200">
          <Newspaper className="h-4 w-4" /> apertura giornalistica
        </div>
        <p className="text-lg font-semibold leading-8 text-white">{crisis.lead}</p>
      </div>

      <p className="mt-6 text-base leading-7 text-slate-200">{crisis.summary}</p>
      <SeverityBar value={crisis.severity} />

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-white/[0.055] p-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-white"><ChevronDown className="h-4 w-4 text-amber-200" /> Cause profonde</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {crisis.causes.map((cause) => (
              <li key={cause} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />{cause}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white/[0.055] p-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-white"><Waves className="h-4 w-4 text-cyan-200" /> Effetti a catena</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {crisis.effects.map((effect) => (
              <li key={effect} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />{effect}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-3xl border border-emerald-200/20 bg-emerald-300/10 p-5">
        <h4 className="mb-3 flex items-center gap-2 font-bold text-emerald-100"><GraduationCap className="h-4 w-4" /> Box scolastico</h4>
        <p className="text-sm leading-6 text-emerald-50/90">{crisis.school}</p>
      </div>

      <div className="mt-4 rounded-3xl border border-amber-200/20 bg-amber-300/10 p-5">
        <h4 className="mb-3 flex items-center gap-2 font-bold text-amber-100"><BookOpen className="h-4 w-4" /> Cosa ci insegna</h4>
        <p className="text-sm leading-6 text-amber-50/90">{crisis.lesson}</p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-black/20 p-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-white"><MessageSquareQuote className="h-4 w-4 text-slate-300" /> Domande guida</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {crisis.questions.map((q) => (
              <li key={q} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">{q}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-black/20 p-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-white"><BadgeInfo className="h-4 w-4 text-slate-300" /> Parole chiave</h4>
          <div className="flex flex-wrap gap-2">
            {crisis.keywords.map((kw) => (
              <span key={kw} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">{kw}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-3xl bg-black/20 p-5">
        <h4 className="mb-3 flex items-center gap-2 font-bold text-white"><FileText className="h-4 w-4 text-slate-300" /> Numeri e segnali da ricordare</h4>
        <div className="grid gap-2">
          {crisis.numbers.map((n) => (
            <div key={n} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">{n}</div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Atlas() {
  const [activeCategory, setActiveCategory] = useState("Tutte");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("sudan");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return crises.filter((crisis) => {
      const categoryMatch = activeCategory === "Tutte" || crisis.category === activeCategory;
      const queryMatch = !q || [
        crisis.title,
        crisis.subtitle,
        crisis.summary,
        crisis.lead,
        crisis.region,
        crisis.period,
        crisis.category,
        crisis.keywords.join(" "),
      ].join(" ").toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [activeCategory, query]);

  const selected = crises.find((crisis) => crisis.id === selectedId) || filtered[0] || crises[0];

  return (
    <section id="atlante" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionTitle eyebrow="atlante interattivo" title="Schede delle crisi" text="Filtra, cerca e apri ogni crisi per vedere cause, conseguenze, lezioni, domande e parole chiave." />
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca: Sudan, clima, debito..."
            className="w-full rounded-full border border-white/10 bg-white/[0.055] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-200/50"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <Pill key={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)}>{cat}</Pill>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-4 md:grid-cols-2 lg:max-h-[1080px] lg:overflow-auto lg:pr-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((crisis) => (
              <CrisisCard
                key={crisis.id}
                crisis={crisis}
                selected={selected.id === crisis.id}
                onClick={() => setSelectedId(crisis.id)}
              />
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">Nessuna crisi trovata. Prova un’altra parola chiave.</div>
          )}
        </div>
        <DetailPanel crisis={selected} />
      </div>
    </section>
  );
}
