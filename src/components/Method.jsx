import { motion } from "framer-motion";
import { crisisMechanism } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function Method() {
  return (
    <section id="metodo" className="mx-auto max-w-7xl px-5 py-20">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionTitle
          eyebrow="metodo scolastico"
          title="Come leggere una crisi"
          text="Una crisi non si studia solo chiedendo cosa è successo. Bisogna distinguere evento, cause profonde, conseguenze e risposte possibili."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {crisisMechanism.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
