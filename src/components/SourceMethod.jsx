import SectionTitle from "./SectionTitle";

export default function SourceMethod() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionTitle
            eyebrow="redazione"
            title="Come verificare una fonte"
            text="La parte giornalistica del sito funziona solo se ogni dato viene collegato a una fonte leggibile e aggiornata."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["1", "Chi parla?", "Controlla autore, ente, competenza e possibili interessi."],
              ["2", "Quando?", "Le crisi cambiano: una fonte vecchia può essere superata."],
              ["3", "Quale dato?", "Distingui numeri verificati, stime, opinioni e propaganda."],
              ["4", "Confronto", "Usa più fonti autorevoli prima di trarre conclusioni."],
            ].map(([n, title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300/15 font-black text-cyan-100">{n}</div>
                <h3 className="font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
