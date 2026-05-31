import { Globe2 } from "lucide-react";
import { mapNodes } from "../data/siteData";
import { cn } from "../utils/cn";

export default function CrisisMap() {
  return (
    <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(251,191,36,.18),transparent_28%),radial-gradient(circle_at_80%_35%,rgba(244,63,94,.16),transparent_25%),radial-gradient(circle_at_55%_85%,rgba(34,211,238,.12),transparent_28%),linear-gradient(135deg,#020617,#0f172a)] p-6">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-amber-200">mappa concettuale</p>
          <h3 className="mt-2 text-2xl font-black text-white">La policrisi non è somma: è moltiplicazione</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Ogni nodo influenza gli altri: una guerra alza i prezzi dell’energia, l’energia alza il costo del cibo, il cibo aumenta instabilità, l’instabilità produce nuove migrazioni.
          </p>
        </div>
        <Globe2 className="hidden h-16 w-16 text-white/20 md:block" />
      </div>

      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M12 28 C30 10, 50 20, 68 28" stroke="white" strokeWidth="0.25" fill="none" strokeDasharray="1 1" />
        <path d="M36 17 C48 35, 50 55, 45 72" stroke="white" strokeWidth="0.25" fill="none" strokeDasharray="1 1" />
        <path d="M68 28 C82 35, 86 48, 82 60" stroke="white" strokeWidth="0.25" fill="none" strokeDasharray="1 1" />
        <path d="M20 62 C30 72, 38 76, 45 72" stroke="white" strokeWidth="0.25" fill="none" strokeDasharray="1 1" />
        <path d="M12 28 C14 42, 17 53, 20 62" stroke="white" strokeWidth="0.25" fill="none" strokeDasharray="1 1" />
      </svg>

      {mapNodes.map((node) => (
        <div key={node.label} className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: node.x, top: node.y }}>
          <div className={cn("rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur-xl", node.pulse && "animate-pulse")}>
            {node.label}
          </div>
        </div>
      ))}
    </div>
  );
}
