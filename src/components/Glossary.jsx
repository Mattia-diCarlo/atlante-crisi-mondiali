import { glossary } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function Glossary() {
  return (
    <section id="glossario" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionTitle eyebrow="lessico" title="Glossario essenziale" text="Parole da capire prima di discutere una crisi mondiale." />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {glossary.map(([term, definition]) => (
          <div key={term} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
            <h3 className="font-black text-white">{term}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{definition}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
