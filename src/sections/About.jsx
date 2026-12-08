import PhotoCard from "../components/PhotoCard";
import { PROFILE } from "../data/profile";

export default function About() {
  const { about } = PROFILE;

  return (
    <section id="about" className="py-24 max-[900px]:py-16 max-[600px]:py-0 max-[600px]:pb-16 max-[600px]:pt-14">
      <div className="mx-auto grid w-full max-w-[1104px] grid-cols-[320px_minmax(0,1fr)] items-start gap-28 px-6 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <PhotoCard
          src={PROFILE.photo}
          hoverSrc={PROFILE.hoverPhoto}
          caption={PROFILE.photoCaption}
        />

        <div>
          <p className="mb-2 flex gap-[14px] font-mono text-xs tracking-[.2em] text-blue">
            <span>01</span>
            <span className="text-indigo-300">/</span>
            <span>ABOUT</span>
          </p>
          <h2 className="max-w-[520px] font-display text-[clamp(36px,5vw,48px)] font-bold leading-[1.1] tracking-[-.02em]">{about.title}</h2>
          <div className="my-7 mb-12 h-px w-16 bg-teal" />

          <div className="max-w-[600px] text-[17px] leading-[1.7] text-muted [&_p]:mb-4 [&_strong]:font-semibold [&_strong]:text-ink">
            <p>
              I am Jhuren Herrera, an <strong>{PROFILE.role.toLowerCase()}</strong> and {about.intro}
            </p>
            <p>{about.extra}</p>
          </div>

          <ul className="mt-6 flex list-none flex-wrap gap-2">
            {about.skills.map((s) => (
              <li key={s} className="rounded-full border border-line bg-surface px-[14px] py-[5px] font-mono text-xs text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
