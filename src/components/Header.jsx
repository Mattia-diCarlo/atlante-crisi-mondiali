import { Globe2 } from "lucide-react";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
      <a href="#top" className="flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-amber-300 to-rose-500 p-2 text-slate-950">
          <Globe2 className="h-5 w-5" />
        </div>
        <div>
          <div className="font-black tracking-tight">Atlante delle Crisi</div>
          <div className="text-[11px] uppercase tracking-[0.25em] text-slate-500">scuola · inchiesta · cinema</div>
        </div>
      </a>
      <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
        <a className="hover:text-white" href="#metodo">Metodo</a>
        <a className="hover:text-white" href="#timeline">Timeline</a>
        <a className="hover:text-white" href="#contemporanea">Contemporanea</a>
        <a className="hover:text-white" href="#atlante">Atlante</a>
        <a className="hover:text-white" href="#glossario">Glossario</a>
        <a className="hover:text-white" href="#fonti">Fonti</a>
      </nav>
    </header>
  );
}
