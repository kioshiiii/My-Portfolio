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
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="logo">
          <span className="logo-accent"></span>
        </a>
        <nav id="primary-navigation" className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              <span className="nav-num">{item.n}</span> {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="theme-toggle"
            data-theme={theme}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span className="theme-toggle-icon theme-toggle-sun" aria-hidden="true">
              <Sun size={12} strokeWidth={2} />
            </span>
            <span className="theme-toggle-track" aria-hidden="true">
              <span className="theme-toggle-thumb" />
            </span>
            <span className="theme-toggle-icon theme-toggle-moon" aria-hidden="true">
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
