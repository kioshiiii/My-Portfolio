import { STATS } from "../data/stats";

export default function Stats() {
  return (
    <section className="grid grid-cols-2 border-y border-line bg-surface">
      {STATS.map((s, index) => (
        <div className={`${index === 0 ? "border-r border-line" : ""} px-4 pb-7 pt-9 text-center`} key={s.label}>
          <div className="font-display text-5xl font-bold leading-none tracking-[-.02em]">{s.value}</div>
          <div className="mt-[10px] font-mono text-[11.5px] tracking-[.15em] text-muted">{s.label}</div>
        </div>
      ))}
    </section>
  );
}
