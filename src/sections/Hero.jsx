import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import CodeCard from "../components/CodeCard";
import { PROFILE } from "../data/profile";
import { SOCIALS } from "../data/socials";
import cvFile from "../assets/CV.pdf";

export default function Hero() {
  return (
    <section id="top" className="py-28 max-[900px]:py-16 max-[600px]:py-12">
      <div className="mx-auto grid w-full max-w-[1104px] grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-[72px] px-6 max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[600px]:gap-8">
        <div>
          <Badge>Available for work</Badge>
          <h1 className="my-4 mt-5 font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.05] tracking-[-.03em]">{PROFILE.name}</h1>
          <h2 className="mb-6 font-display text-[30px] font-medium text-teal">{PROFILE.role}</h2>
          <p className="mb-8 max-w-[565px] text-[17px] leading-[1.65] text-muted">I build responsive, user-friendly web apps with React, Node.js and MongoDB.</p>
          <div className="flex flex-wrap gap-3">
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
          <ul className="mt-10 flex list-none gap-6 font-mono text-[13px] tracking-[.1em] text-ink max-[600px]:mt-7 max-[600px]:flex-wrap max-[600px]:gap-x-[18px] max-[600px]:gap-y-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue"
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
