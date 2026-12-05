import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cpu, Server } from "lucide-react";
import reactIcon from "../assets/tech-icons/react.svg";
import javascriptIcon from "../assets/tech-icons/js.svg";
import tailwindIcon from "../assets/tech-icons/tailwindcss.svg";
import htmlIcon from "../assets/tech-icons/html5.svg";
import cssIcon from "../assets/tech-icons/css3.svg";
import nodeIcon from "../assets/tech-icons/nodejs.svg";
import phpIcon from "../assets/tech-icons/php.svg";
import mongoIcon from "../assets/tech-icons/mongodb.svg";
import cppIcon from "../assets/tech-icons/cplusplus.svg";
import gitIcon from "../assets/tech-icons/git.svg";
import vscodeIcon from "../assets/tech-icons/vscode.svg";
import figmaIcon from "../assets/tech-icons/figma.svg";
import supabaseIcon from "../assets/tech-icons/supabase.svg";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, CERTIFICATES, ACHIEVEMENTS, TECH_STACK, TABS } from "../data/work";

const STACK_ICONS = {
  react: reactIcon,
  js: javascriptIcon,
  tailwindcss: tailwindIcon,
  html5: htmlIcon,
  css3: cssIcon,
  nodejs: nodeIcon,
  php: phpIcon,
  mongodb: mongoIcon,
  "c++": cppIcon,
  git: gitIcon,
  vscode: vscodeIcon,
  figma: figmaIcon,
  reactnative: reactIcon,
  supabase: supabaseIcon,
};

const CARD_TABS = {
  projects: { items: PROJECTS, placeholder: "Project Preview" },
  certificates: { items: CERTIFICATES, placeholder: "Certificate" },
  achievements: { items: ACHIEVEMENTS, placeholder: "Photo" },
};

const HEADING_BY_TAB = {
  projects: { label: "SELECTED WORK", title: "Things I’ve built." },
  certificates: { label: "CERTIFICATES", title: "Credentials I’ve earned." },
  achievements: { label: "ACHIEVEMENTS", title: "Milestones I’m proud of." },
  stack: { label: "TECH STACK", title: "Tools I work with." },
};

export default function Work() {
  const [tab, setTab] = useState("projects");
  const reduceMotion = useReducedMotion();
  const current = CARD_TABS[tab];
  const heading = HEADING_BY_TAB[tab];

  return (
    <section id="work" className="border-t border-line pb-24 pt-[88px] max-[600px]:pb-[72px] max-[600px]:pt-14">
      <div className="mx-auto w-full max-w-[1104px] px-6">
        <SectionHeading index="03" label={heading.label} title={heading.title} />

        <div className="my-8 mt-12 inline-flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Work categories">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`relative cursor-pointer rounded-lg border-0 bg-transparent px-4 py-2 font-mono text-[12.5px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-2 ${tab === t.id ? "font-semibold text-blue-contrast hover:text-blue-contrast" : "text-muted hover:text-ink"}`}
              onClick={() => setTab(t.id)}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="work-tab-highlight"
                  className="absolute inset-0 rounded-lg bg-blue"
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeInOut" }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{t.label}</span>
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
          <div className="max-w-[900px] space-y-8" role="tabpanel">
            {TECH_STACK.map((group) => (
              <section key={group.group} aria-label={group.group}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[.16em] text-muted">
                  {group.group}
                </h3>
                <ul className="grid list-none grid-cols-2 gap-3 min-[480px]:grid-cols-3 min-[700px]:grid-cols-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-3 py-4 text-center transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_12px_28px_rgba(15,23,42,.08)]"
                    >
                      <span className="grid h-10 w-10 place-items-center transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                        {skill.icon ? (
                          <img src={STACK_ICONS[skill.icon]} className="h-10 w-10" alt="" />
                        ) : skill.fallbackIcon === "cpu" ? (
                          <Cpu className="h-9 w-9 text-blue" strokeWidth={1.7} />
                        ) : (
                          <Server className="h-9 w-9 text-blue" strokeWidth={1.7} />
                        )}
                      </span>
                      <span className="font-mono text-xs text-ink">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
