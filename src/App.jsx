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
  return (
    <div className="min-h-screen bg-bg text-ink [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:24px_24px]">
      <Navbar />
      <main>
        <Hero />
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
