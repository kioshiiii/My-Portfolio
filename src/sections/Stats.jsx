import { STATS } from "../data/stats";

export default function Stats() {
  return (
    <section className="grid grid-cols-4 border-y border-line bg-surface max-[900px]:grid-cols-2">
      {STATS.map((s, index) => (
        <div className={`border-r border-line px-4 pb-7 pt-9 text-center max-[900px]:border-r ${index === STATS.length - 1 ? "border-r-0" : ""} ${index % 2 === 1 ? "max-[900px]:border-r-0" : ""} ${index < 2 ? "max-[900px]:border-b" : ""}`} key={s.label}>
          <div className="font-display text-5xl font-bold leading-none tracking-[-.02em]">{s.value}</div>
          <div className="mt-[10px] font-mono text-[11.5px] tracking-[.15em] text-muted">{s.label}</div>
        </div>
      ))}
    </section>
  );
}
