import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FlipCard from "./FlipCard";

const PROJECT_STATUSES = {
  live: { label: "Live", dot: "bg-emerald-500", pulse: true },
  beta: { label: "Beta", dot: "bg-amber-500", pulse: true },
  development: { label: "In development", dot: "bg-blue", pulse: true },
  archived: { label: "Archived", dot: "bg-slate-400", pulse: false },
};

export default function ProjectCard({ index, item, placeholder = "Project Preview" }) {
  const [failed, setFailed] = useState(false);
  const status = PROJECT_STATUSES[item.status] ?? PROJECT_STATUSES.live;

  return (
    <article className="flex h-full flex-col items-center overflow-visible rounded-[20px] border border-line bg-surface p-3">
      <FlipCard
        width={360}
        height={360}
        radius={16}
        background="var(--surface)"
        color="var(--ink)"
        ariaLabel={`${item.title} project details. Activate to flip.`}
        front={
          <div className="relative h-full w-full bg-soft">
            {item.image && !failed ? (
              <img
                className="h-full w-full object-cover"
                src={item.image}
                alt={item.title}
                onError={() => setFailed(true)}
              />
            ) : (
              <span className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-[.18em] text-muted">
                {placeholder}
              </span>
            )}
            <span className="absolute left-4 top-4 rounded-full bg-slate-950/75 px-3 py-1 font-mono text-xs text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent px-5 pb-5 pt-16 text-white">
              <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[.14em] text-slate-200">
                Click or drag to explore
              </p>
            </div>
          </div>
        }
        back={
          <div className="flex h-full flex-col p-6 max-[600px]:p-5">
            <p className="font-mono text-xs uppercase tracking-[.18em] text-blue">
              {String(index + 1).padStart(2, "0")} / {placeholder}
            </p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">{item.description}</p>
            {item.tags?.length > 0 && (
              <ul className="mt-5 flex list-none flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded bg-soft px-2 py-1 font-mono text-[11px] text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[.12em] text-muted">
              Click or drag to return
            </p>
          </div>
        }
      />
      {item.link && (
        <a
          href={item.link}
          className="group mt-3 flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-ink transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-blue hover:shadow-[0_8px_24px_rgba(37,99,235,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="flex flex-col">
            <span className="text-sm font-semibold">
              View {placeholder === "Project Preview" ? "project" : "details"}
            </span>
            {placeholder === "Project Preview" ? (
              <span className="mt-1 flex h-4 items-center gap-1.5 text-xs leading-none text-muted">
                <span>Status:</span>
                <span
                  className={`block h-2 w-2 shrink-0 rounded-full ${status.dot} ${status.pulse ? "animate-pulse motion-reduce:animate-none" : ""}`}
                  aria-hidden="true"
                />
                <span>{status.label}</span>
              </span>
            ) : (
              <span className="mt-0.5 text-xs text-muted">Open for more information</span>
            )}
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-soft text-blue transition-[background-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:bg-blue group-hover:text-white">
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </span>
        </a>
      )}
    </article>
  );
}
