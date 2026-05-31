import { ScrollText } from "lucide-react";
import { sourceList } from "../data/siteData";

export default function Footer() {
  return (
    <footer id="fonti" className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-2"><ScrollText className="h-5 w-5 text-amber-200" /></div>
            <h3 className="text-xl font-black">Atlante delle Crisi Mondiali</h3>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
            Prototipo didattico: i dati vanno verificati e aggiornati periodicamente, perché molte crisi sono in evoluzione. La struttura è pronta per essere trasformata in sito React/Vite e pubblicata su GitHub Pages.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white">Fonti essenziali da citare nella pagina finale</h4>
          <div className="mt-4 grid gap-2">
            {sourceList.map((source) => (
              <div key={source} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">{source}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
