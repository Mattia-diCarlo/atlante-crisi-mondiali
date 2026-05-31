export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div>
      <p className="text-sm uppercase tracking-[0.35em] text-amber-200">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">{title}</h2>
      {text && <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{text}</p>}
    </div>
  );
}
