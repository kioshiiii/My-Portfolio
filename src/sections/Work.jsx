import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, CERTIFICATES, ACHIEVEMENTS, TECH_STACK, TABS } from "../data/work";

const CARD_TABS = {
  projects: { items: PROJECTS, placeholder: "Screenshot" },
  certificates: { items: CERTIFICATES, placeholder: "Certificate" },
  achievements: { items: ACHIEVEMENTS, placeholder: "Photo" },
};

export default function Work() {
  const [tab, setTab] = useState("projects");
  const current = CARD_TABS[tab];

  return (
    <section id="work" className="work">
      <div className="wrap">
        <SectionHeading index="03" label="SELECTED WORK" title="Things I’ve built." />

        <div className="tabs" role="tablist" aria-label="Work categories">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`tab ${tab === t.id ? "tab-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {current ? (
          <div className="cards" role="tabpanel">
            {current.items.map((item, i) => (
              <ProjectCard key={item.title} index={i} item={item} placeholder={current.placeholder} />
            ))}
          </div>
        ) : (
          <div className="stack" role="tabpanel">
            <ul className="chips">
              {[...new Set(TECH_STACK.flatMap((group) => group.items))].map((skill) => (
                <li key={skill} className="chip">{skill}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
