import { motion } from "framer-motion";
import { chapters, metrics, styleBadges } from "../data/siteData";
import MetricCard from "./MetricCard";

export default function IntroCards() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => <MetricCard key={metric.label} item={metric} index={index} />)}
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-4">
        {chapters.map((chapter, index) => (
          <motion.div
            key={chapter.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="rounded-3xl border border-white/10 bg-black/20 p-5"
          >
            <div className="text-sm font-black tracking-[0.35em] text-amber-200">{chapter.n}</div>
            <h3 className="mt-4 text-xl font-black text-white">{chapter.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{chapter.text}</p>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12">
        <div className="grid gap-4 md:grid-cols-4">
          {styleBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-3xl border border-white/10 bg-white/[0.045] p-5"
              >
                <Icon className="h-5 w-5 text-amber-200" />
                <h3 className="mt-4 font-black text-white">{badge.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{badge.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
