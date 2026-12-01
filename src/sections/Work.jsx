import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, CERTIFICATES, ACHIEVEMENTS, TECH_STACK, TABS } from "../data/work";

const CARD_TABS = {
  projects: { items: PROJECTS, placeholder: "Project Preview" },
  certificates: { items: CERTIFICATES, placeholder: "Certificate" },
  achievements: { items: ACHIEVEMENTS, placeholder: "Photo" },
};

export default function Work() {
  const [tab, setTab] = useState("projects");
  const current = CARD_TABS[tab];

  return (
    <section id="work" className="border-t border-line pb-24 pt-[88px] max-[600px]:pb-[72px] max-[600px]:pt-14">
      <div className="mx-auto w-full max-w-[1104px] px-6">
        <SectionHeading index="03" label="SELECTED WORK" title="Things I’ve built." />

        <div className="my-8 mt-12 inline-flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Work categories">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`cursor-pointer rounded-lg border-0 bg-transparent px-4 py-2 font-mono text-[12.5px] text-muted transition-[background-color,color] duration-150 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-2 ${tab === t.id ? "bg-blue font-semibold text-blue-contrast hover:text-blue-contrast" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {current ? (
          <div className="grid grid-cols-3 gap-6 min-[901px]:max-[1100px]:grid-cols-2 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-[18px]" role="tabpanel">
            {current.items.map((item, i) => (
              <ProjectCard key={item.title} index={i} item={item} placeholder={current.placeholder} />
            ))}
          </div>
        ) : (
          <div role="tabpanel">
            <ul className="flex max-w-[760px] list-none flex-wrap gap-[10px]">
              {[...new Set(TECH_STACK.flatMap((group) => group.items))].map((skill) => (
                <li key={skill} className="rounded-full border border-line bg-surface px-[14px] py-[5px] font-mono text-xs text-ink">{skill}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
