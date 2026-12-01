import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { NAV } from "../../data/nav";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const setThemeFromSwitch = (checked) => {
    setTheme(checked ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface backdrop-blur">
      <div className="mx-auto flex h-[57px] w-full max-w-[1104px] items-center justify-between px-6">
        <a href="#top" className="font-mono text-[15px] font-medium">
          <span className="text-blue"></span>
        </a>
        <nav
          id="primary-navigation"
          className={`flex gap-8 font-mono text-[12.5px] tracking-[.12em] text-muted max-[900px]:absolute max-[900px]:left-0 max-[900px]:right-0 max-[900px]:top-full max-[900px]:flex-col max-[900px]:gap-0 max-[900px]:border-b max-[900px]:border-line max-[900px]:bg-surface max-[900px]:px-6 max-[900px]:pb-4 max-[900px]:pt-2 max-[900px]:shadow-[0_12px_24px_rgba(15,23,42,.12)] ${menuOpen ? "max-[900px]:flex" : "max-[900px]:hidden"}`}
        >
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="hover:text-ink max-[900px]:py-3">
              <span className="text-blue">{item.n}</span> {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            className="hidden h-9 w-9 cursor-pointer place-items-center rounded-lg border border-line bg-surface text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-[3px] max-[900px]:inline-grid"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <div className="flex items-center gap-1 text-muted">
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
          <Button href="#contact" size="sm">
            Hire me
          </Button>
        </div>
      </div>
    </header>
  );
}
