import { useState } from "react";

export default function ProjectCard({ index, item, placeholder = "Screenshot" }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="card">
      <div className="card-media">
        {item.image && !failed && (
          <img src={item.image} alt={item.title} onError={() => setFailed(true)} />
        )}
        {(!item.image || failed) && <span className="card-placeholder">{placeholder}</span>}
        <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-desc">{item.description}</p>
        {item.tags?.length > 0 && (
          <ul className="tags">
            {item.tags.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
        )}
        {item.link && (
          <a href={item.link} className="card-link" target="_blank" rel="noreferrer">
            View {placeholder === "Screenshot" ? "project" : "details"} →
          </a>
        )}
      </div>
    </article>
  );
}
