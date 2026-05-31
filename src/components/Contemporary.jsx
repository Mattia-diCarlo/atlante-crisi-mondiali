import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const factors = [
  { title: "Conflitti prolungati", text: "Ucraina, Sudan, Gaza, Myanmar, Sahel e altri teatri rendono permanente l’emergenza." },
  { title: "Clima come moltiplicatore", text: "Caldo, siccità e alluvioni non sostituiscono le guerre: spesso le aggravano." },
  { title: "Debito e tagli agli aiuti", text: "Molti governi e organizzazioni umanitarie hanno meno spazio fiscale proprio quando i bisogni aumentano." },
  { title: "Fame e sfollamento", text: "La fame non è solo mancanza di cibo: è accesso, sicurezza, reddito, logistica e pace." },
];

export default function Contemporary() {
  return (
    <section id="contemporanea" className="mx-auto max-w-7xl px-5 py-20">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-rose-300/20 bg-gradient-to-br from-rose-500/15 via-orange-400/10 to-white/[0.04] p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-rose-200">inchiesta centrale</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">La policrisi del 2026</h2>
          <p className="mt-6 text-lg leading-8 text-slate-200">
            La crisi contemporanea non ha un solo volto. È una rete di guerre, clima, fame, debito, migrazioni, disinformazione e sfiducia. Il tratto nuovo è la simultaneità: mentre una crisi esplode, le altre limitano la capacità di rispondere.
          </p>
          <div className="mt-8 rounded-3xl bg-black/25 p-5">
            <div className="flex items-center gap-3 text-amber-100">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-bold">Tesi del sito</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">Non mostrare le crisi come episodi isolati, ma come un sistema di cause ed effetti collegati.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {factors.map((factor, index) => (
            <motion.div
              key={factor.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-amber-200">0{index + 1}</div>
              <h3 className="text-xl font-bold text-white">{factor.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{factor.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
