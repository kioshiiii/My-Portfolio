import { useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import MobilePillNav from "./components/layout/MobilePillNav";
import Footer from "./components/layout/Footer";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import ChatButton from "./components/ChatButton";

export default function App() {
  useEffect(() => {
    const renderSearch = () => {
      if (document.querySelector("#google-search .gsc-control-cse")) return;

      const searchElement = window.google?.search?.cse?.element;
      if (!searchElement) {
        console.error("Google Programmable Search Engine failed to initialize.");
        return;
      }

      searchElement.render({ div: "google-search", tag: "search" });
    };

    const scriptId = "google-cse-script";
    if (document.getElementById(scriptId)) {
      if (window.google?.search?.cse?.element) renderSearch();
      return;
    }

    window.__gcse = {
      parsetags: "explicit",
      initializationCallback: () => {
        if (document.readyState === "complete") {
          renderSearch();
        } else {
          window.google.setOnLoadCallback(renderSearch, true);
        }
      },
    };

    const script = document.createElement("script");
    script.id = scriptId;
    script.async = true;
    script.src = "https://cse.google.com/cse.js?cx=87c14592331384ae6";
    script.onerror = () => {
      console.error("Failed to load Google Programmable Search Engine.");
    };
    document.head.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:24px_24px]">
      <Navbar />
      <main>
        <Hero />
        <section className="border-y border-line bg-surface/70 py-6" aria-label="Search">
          <div className="mx-auto w-full max-w-[1104px] px-6">
            <div id="google-search" />
          </div>
        </section>
        <Stats />
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
      <MobilePillNav />
      <ChatButton />
    </div>
  );
}
