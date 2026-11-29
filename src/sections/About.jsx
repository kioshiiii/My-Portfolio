import PhotoCard from "../components/PhotoCard";
import { PROFILE } from "../data/profile";

export default function About() {
  const { about } = PROFILE;

  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <PhotoCard
          src={PROFILE.photo}
          hoverSrc={PROFILE.hoverPhoto}
          caption={PROFILE.photoCaption}
        />

        <div>
          <p className="eyebrow">
            <span>01</span>
            <span className="eyebrow-slash">/</span>
            <span>ABOUT</span>
          </p>
          <h2 className="about-title">{about.title}</h2>
          <div className="about-rule" />

          <div className="about-text">
            <p>
              I am Jhuren Herrera, a <strong>{PROFILE.role}</strong> and {about.intro}
            </p>
            <p>{about.extra}</p>
          </div>

          <ul className="chips">
            {about.skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
