export default function SectionHeading({ index, label, title, align = "left", rule = "teal" }) {
  const alignment = align === "center" ? "text-center" : "text-left";
  const ruleColor = rule === "ink" ? "bg-ink" : "bg-teal";

  return (
    <div className={alignment}>
      <p className="mb-2 flex gap-[14px] font-mono text-xs tracking-[.2em] text-blue">
        <span>{index}</span>
        <span className="text-indigo-300">/</span>
        <span>{label}</span>
      </p>
      <h2 className="font-display text-[clamp(36px,5vw,48px)] font-bold leading-[1.1] tracking-[-.02em]">
        {title}
      </h2>
      {rule && <div className={`mt-6 h-px w-16 ${ruleColor}`} />}
    </div>
  );
}
