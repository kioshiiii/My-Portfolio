import { useEffect, useState } from "react";
import { NAV } from "../../data/nav";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import GooeyNav from "./GooeyNav";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = NAV.findIndex((item) => item.href === window.location.hash);
    return index >= 0 ? index : 0;
  });
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateActiveIndex = () => {
      const index = NAV.findIndex((item) => item.href === window.location.hash);
      if (index >= 0) setActiveIndex(index);
    };

    window.addEventListener("hashchange", updateActiveIndex);
    return () => window.removeEventListener("hashchange", updateActiveIndex);
  }, []);

  const setThemeFromSwitch = (checked) => {
    setTheme(checked ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-10 px-4 pt-3 max-[900px]:px-3">
      <div className="relative mx-auto grid h-[58px] w-full max-w-[1104px] grid-cols-[1fr_auto_1fr] items-center gap-3 max-[900px]:grid-cols-[auto_1fr_auto] max-[900px]:gap-2">
        <a
          href="#top"
          className="mr-auto inline-flex h-10 items-center rounded-full border border-line bg-surface/90 px-4 font-mono text-[13px] font-semibold tracking-[.08em] shadow-[0_8px_24px_rgba(15,23,42,.10)] backdrop-blur-xl"
        >
          <span className="text-blue">K</span><span className="text-ink">IOSHI</span>
        </a>
        <GooeyNav
          items={NAV.map((item) => ({
            label: item.label,
            href: item.href,
          }))}
          activeIndex={activeIndex}
          onChange={(index) => setActiveIndex(index)}
          theme={theme}
          size="sm"
          frame={true}
          particleCount={12}
          spread={44}
          animationTime={550}
          timeVariance={220}
          gooeyness={0.58}
          wobble={0.45}
          className="max-[900px]:hidden"
        />
        <nav
          id="primary-navigation"
          className={`hidden font-mono text-[12.5px] tracking-[.12em] text-muted max-[900px]:absolute max-[900px]:left-[-12px] max-[900px]:right-[-12px] max-[900px]:top-[calc(100%+8px)] max-[900px]:flex-col max-[900px]:gap-0 max-[900px]:rounded-[20px] max-[900px]:border max-[900px]:border-line max-[900px]:bg-surface/95 max-[900px]:px-5 max-[900px]:pb-3 max-[900px]:pt-2 max-[900px]:shadow-[0_16px_40px_rgba(15,23,42,.18)] max-[900px]:backdrop-blur-xl ${menuOpen ? "max-[900px]:flex" : "max-[900px]:hidden"}`}
        >
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="hover:text-ink max-[900px]:py-3">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="hidden h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-[0_8px_24px_rgba(15,23,42,.10)] backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-[3px] max-[900px]:inline-grid"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <div className="flex h-10 items-center gap-1 rounded-full border border-line bg-surface/90 px-3 text-muted shadow-[0_8px_24px_rgba(15,23,42,.10)] backdrop-blur-xl">
            <Sun
              size={12}
              strokeWidth={2}
              className={theme === "light" ? "text-blue" : "opacity-50"}
              aria-hidden="true"
            />
            <BaseSwitch.Root
              checked={theme === "dark"}
              onCheckedChange={setThemeFromSwitch}
              nativeButton
              render={<button type="button" />}
              className={`peer inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-sm outline-none transition-all focus-visible:border-blue focus-visible:ring-[3px] focus-visible:ring-blue disabled:cursor-not-allowed disabled:opacity-50 data-[checked]:bg-blue ${theme === "dark" ? "data-[unchecked]:bg-slate-700" : "data-[unchecked]:bg-slate-200"}`}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <BaseSwitch.Thumb className="pointer-events-none block h-4 w-4 rounded-full bg-white ring-0 transition-transform data-[checked]:translate-x-[calc(100%_-_2px)] data-[unchecked]:translate-x-0" />
            </BaseSwitch.Root>
            <Moon
              size={12}
              strokeWidth={2}
              className={theme === "dark" ? "text-blue" : "opacity-50"}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
