import { motion } from "framer-motion";

export default function MetricCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl hover:border-white/25 hover:bg-white/[0.09]"
    >
      <div className="mb-6 flex items-center justify-between">
        <Icon className="h-5 w-5 text-amber-200" />
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-slate-300">dato chiave</span>
      </div>
      <div className="text-4xl font-black tracking-tight text-white md:text-5xl">{item.value}</div>
      <p className="mt-3 text-sm leading-6 text-slate-300">{item.label}</p>
      <p className="mt-4 text-xs text-slate-500">{item.hint}</p>
    </motion.div>
  );
}
