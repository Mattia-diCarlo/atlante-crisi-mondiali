import { motion } from "framer-motion";
import { timeline } from "../data/siteData";
import SectionTitle from "./SectionTitle";

function Timeline() {
  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
      <div className="absolute bottom-8 left-10 top-16 w-px bg-gradient-to-b from-amber-300 via-white/20 to-transparent" />
      <div className="space-y-5">
        {timeline.map((item, index) => (
          <motion.div
            key={`${item.year}-${item.title}`}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="relative grid gap-3 pl-12 md:grid-cols-[100px_1fr] md:gap-8"
          >
            <div className="absolute left-[27px] top-2 h-6 w-6 rounded-full border border-amber-200 bg-slate-950 p-1">
              <div className="h-full w-full rounded-full bg-amber-300" />
            </div>
            <div className="font-black text-amber-200">{item.year}</div>
            <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">{item.type}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function TimelineSection() {
  return (
    <section id="timeline" className="mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <SectionTitle
        eyebrow="timeline"
        title="Dalle crisi isolate alle crisi connesse"
        text="La storia mostra un passaggio: prima crisi economiche, militari o sanitarie relativamente distinguibili; oggi crisi simultanee che si rafforzano tra loro."
      />
      <Timeline />
    </section>
  );
}
