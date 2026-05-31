import { motion } from "framer-motion";
import { ArrowRight, Clock3 } from "lucide-react";
import CrisisMap from "./CrisisMap";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
      <div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-slate-300">
          <Clock3 className="h-4 w-4 text-amber-200" /> Dossier aggiornato sulla crisi contemporanea
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-7 text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
        >
          Le crisi che hanno cambiato il mondo.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-7 max-w-2xl text-lg leading-8 text-slate-300"
        >
          Un sito scolastico, giornalistico e cinematografico per capire guerre, economia, clima, fame, migrazioni, sanità e crisi digitali: non come episodi separati, ma come un sistema di scosse che attraversa storia e presente.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-8 flex flex-wrap gap-3">
          <a href="#atlante" className="group rounded-full bg-white px-5 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
            Esplora l’atlante <ArrowRight className="ml-2 inline h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a href="#contemporanea" className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
            Vedi la policrisi
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative rounded-[2.3rem] border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />
        <CrisisMap />
      </motion.div>
    </section>
  );
}
