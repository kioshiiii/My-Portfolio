export default function SectionHeading({ index, label, title, align = "left", rule = "teal" }) {
  return (
    <div className={`heading heading-${align}`}>
      <p className="eyebrow">
        <span>{index}</span>
        <span className="eyebrow-slash">/</span>
        <span>{label}</span>
      </p>
      <h2 className="heading-title">{title}</h2>
      {rule && <div className={`heading-rule heading-rule-${rule}`} />}
    </div>
  );
}
