import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { NAV } from "../../data/nav";
import { Menu, Moon, Sun, X } from "lucide-react";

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

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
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
          <button
            type="button"
            className="inline-flex h-8 w-[66px] cursor-pointer items-center justify-between gap-1 rounded-full border border-line bg-surface px-[7px] py-1 text-muted shadow-[inset_0_0_0_1px_rgba(255,255,255,.04)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-blue hover:shadow-[0_4px_14px_rgba(37,99,235,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-[3px]"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span className="inline-grid h-[14px] w-[14px] place-items-center text-xs leading-none" aria-hidden="true">
              <Sun size={12} strokeWidth={2} />
            </span>
            <span className={`relative h-4 w-[26px] shrink-0 rounded-full transition-colors duration-200 ${theme === "dark" ? "bg-slate-800" : "bg-blue-100"}`} aria-hidden="true">
              <span className={`absolute left-[3px] top-[3px] h-[10px] w-[10px] rounded-full transition-[transform,background-color] duration-200 ${theme === "dark" ? "translate-x-[10px] bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,.45)]" : "bg-blue shadow-[0_1px_4px_rgba(37,99,235,.35)]"}`} />
            </span>
            <span className="inline-grid h-[14px] w-[14px] place-items-center text-xs leading-none" aria-hidden="true">
              <Moon size={12} strokeWidth={2} />
            </span>
          </button>
          <Button href="#contact" size="sm">
            Hire me
          </Button>
        </div>
      </div>
    </header>
  );
}
