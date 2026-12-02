import { BriefcaseBusiness, FolderKanban, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { NAV } from "../../data/nav";

const icons = [UserRound, BriefcaseBusiness, FolderKanban, Mail];

export default function MobilePillNav() {
  const [activeHref, setActiveHref] = useState(() => window.location.hash || NAV[0].href);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-surface/90 p-2 text-muted shadow-[0_12px_36px_rgba(15,23,42,.22)] backdrop-blur-xl max-[900px]:flex"
    >
      {NAV.map((item, index) => {
        const Icon = icons[index];
        const isActive = activeHref === item.href;

        return (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={isActive ? "location" : undefined}
            title={item.label}
            onClick={() => setActiveHref(item.href)}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-2 ${
              isActive ? "bg-blue text-white" : "text-muted hover:bg-bg hover:text-ink"
            }`}
          >
            <Icon size={19} strokeWidth={2} aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
