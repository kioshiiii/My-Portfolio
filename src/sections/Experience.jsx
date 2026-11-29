import SectionHeading from "../components/SectionHeading";
import { WORK, EDUCATION } from "../data/experience";

function Column({ label, items }) {
  return (
    <div className="xp-col">
      <h3 className="xp-label">{label}</h3>
      <ul className="xp-list">
        {items.map((it) => (
          <li key={it.title + it.date} className="xp-item">
            <div className="xp-main">
              {it.logo && (
                <img
                  className="xp-logo"
                  src={it.logo}
                  alt={`${it.title} logo`}
                />
              )}
              <div className="xp-content">
                <div className="xp-row">
                  <span className="xp-title">{it.title}</span>
                  <span className="xp-date">{it.date}</span>
                </div>
                <p className="xp-sub">{it.subtitle}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="wrap">
        <SectionHeading index="02" label="EXPERIENCE" title="Where I’ve been." rule="ink" />
        <div className="xp-grid">
          <Column label="WORK" items={WORK} />
          <Column label="EDUCATION" items={EDUCATION} />
        </div>
      </div>
    </section>
  );
}
