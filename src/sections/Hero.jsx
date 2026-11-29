import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import CodeCard from "../components/CodeCard";
import { PROFILE } from "../data/profile";
import { SOCIALS } from "../data/socials";
import cvFile from "../assets/CV.pdf";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div>
          <Badge>Available for work</Badge>
          <h1 className="name">{PROFILE.name}</h1>
          <h2 className="role">{PROFILE.role}</h2>
          <p className="bio">{PROFILE.bio}</p>
          <div className="cta">
            <Button href="#work">View my work →</Button>
            <Button href="#contact" variant="outline">
              Get in touch
            </Button>
            <Button
              href={cvFile}
              variant="outline"
              download="CV.pdf"
            >
              Download CV
            </Button>
          </div>
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ↗ {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <CodeCard />
      </div>
    </section>
  );
}
