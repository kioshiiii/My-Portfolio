import Navbar from "./components/layout/Navbar";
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
    <div className="page">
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
      <ChatButton />
    </div>
  );
}
