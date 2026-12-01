import SectionHeading from "../components/SectionHeading";
import { WORK, EDUCATION } from "../data/experience";

function Column({ label, items }) {
  return (
    <div>
      <h3 className="pb-6 font-mono text-xs font-normal tracking-[.18em] text-blue">{label}</h3>
      <ul className="list-none border-t border-line">
        {items.map((it) => (
          <li key={it.title + it.date} className="border-b border-line py-6">
            <div className="flex items-start gap-3 max-[600px]:gap-[10px]">
              {it.logo && (
                <img
                  className="h-12 w-12 shrink-0 rounded-md object-contain max-[600px]:h-10 max-[600px]:w-10"
                  src={it.logo}
                  alt={`${it.title} logo`}
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4 max-[600px]:flex-col max-[600px]:gap-1">
                  <span className="font-display text-xl font-medium">{it.title}</span>
                  <span className="whitespace-nowrap pt-1 font-mono text-xs text-teal max-[600px]:whitespace-normal">{it.date}</span>
                </div>
                <p className="mt-1 text-[15px] text-muted">{it.subtitle}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-surface px-0 pb-24 pt-20 max-[600px]:pb-[72px] max-[600px]:pt-14">
      <div className="mx-auto w-full max-w-[1104px] px-6">
        <SectionHeading index="02" label="EXPERIENCE" title="Where I’ve been." rule="ink" />
        <div className="mt-12 grid grid-cols-2 gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-9">
          <Column label="WORK" items={WORK} />
          <Column label="EDUCATION" items={EDUCATION} />
        </div>
      </div>
    </section>
  );
}
