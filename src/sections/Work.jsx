import { useRef, useState } from "react";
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
import { PROJECTS, TECH_STACK, TABS } from "../data/work";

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

export default function Work() {
  const [tab, setTab] = useState("projects");
  const reduceMotion = useReducedMotion();
  const carouselDrag = useRef(null);
  const suppressClickUntil = useRef(0);
  const isProjects = tab === "projects";

  const startCarouselDrag = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    carouselDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const moveCarouselDrag = (event) => {
    const drag = carouselDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) < 6) return;

    if (!drag.moved) {
      drag.moved = true;
      event.currentTarget.dataset.dragging = "true";
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    event.currentTarget.scrollLeft = drag.startScrollLeft - distance;
    event.preventDefault();
  };

  const finishCarouselDrag = (event) => {
    const drag = carouselDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.moved) suppressClickUntil.current = performance.now() + 400;
    carouselDrag.current = null;
    delete event.currentTarget.dataset.dragging;
  };

  const preventDraggedClick = (event) => {
    if (event.detail === 0 || performance.now() > suppressClickUntil.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <section id="work" className="border-t border-line pb-24 pt-[88px] max-[600px]:pb-[72px] max-[600px]:pt-14">
      <div className="mx-auto w-full max-w-[1104px] px-6">
        <SectionHeading
          index="03"
          label={isProjects ? "SELECTED WORK" : "TECH STACK"}
          title={isProjects ? "Things I’ve built." : "Tools I work with."}
        />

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

        {isProjects ? (
          <div
            className="project-carousel flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-6"
            role="tabpanel"
            aria-label="Projects"
            tabIndex={0}
            onPointerDown={startCarouselDrag}
            onPointerMove={moveCarouselDrag}
            onPointerUp={finishCarouselDrag}
            onPointerCancel={finishCarouselDrag}
            onClickCapture={preventDraggedClick}
          >
            {PROJECTS.map((item, i) => (
              <div
                key={item.title}
                className="w-[min(360px,calc(100vw-3rem))] shrink-0 snap-start"
              >
                <ProjectCard index={i} item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8" role="tabpanel">
            {TECH_STACK.map((group) => (
              <section key={group.group} aria-label={group.group}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[.16em] text-muted">
                  {group.group}
                </h3>
                <div className="tech-marquee">
                  <div className="tech-marquee-track">
                    {[false, true].map((duplicate) => (
                      <ul
                        key={String(duplicate)}
                        className="tech-marquee-list"
                        aria-hidden={duplicate || undefined}
                      >
                        {group.items.map((skill) => (
                          <li
                            key={skill.name}
                            className="group flex min-h-[112px] w-[140px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-3 py-4 text-center transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_12px_28px_rgba(15,23,42,.08)]"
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
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
