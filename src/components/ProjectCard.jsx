import { useState } from "react";

export default function ProjectCard({ index, item, placeholder = "Screenshot" }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-surface">
      <div className="relative h-[197px] bg-soft">
        {item.image && !failed && (
          <img className="h-full w-full object-cover" src={item.image} alt={item.title} onError={() => setFailed(true)} />
        )}
        {(!item.image || failed) && <span className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-[.18em] text-muted">{placeholder}</span>}
        <span className="absolute left-[14px] top-3 font-mono text-xs text-blue">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 max-[600px]:p-5">
        <h3 className="font-display text-2xl font-medium text-ink">{item.title}</h3>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{item.description}</p>
        {item.tags?.length > 0 && (
          <ul className="mt-[14px] flex list-none flex-wrap gap-[6px]">
            {item.tags.map((t) => (
              <li key={t} className="rounded bg-soft px-2 py-[3px] font-mono text-[11px] text-ink">{t}</li>
            ))}
          </ul>
        )}
        {item.link && (
          <a href={item.link} className="mt-auto pt-5 font-mono text-xs uppercase tracking-[.12em] text-blue hover:underline" target="_blank" rel="noreferrer">
            View {placeholder === "Screenshot" ? "project" : "details"} →
          </a>
        )}
      </div>
    </article>
  );
}
