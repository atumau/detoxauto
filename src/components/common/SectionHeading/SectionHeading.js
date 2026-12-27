import "./SectionHeading.css";
export default function SectionHeading({ eyebrow, title, desc, align = "left" }) {
  return (
    <div className={`section-head reveal ${align === "center" ? "section-head--center" : ""}`}>
      {eyebrow && <span className="eyebrow" data-scramble>{eyebrow}</span>}
      <h2 className="section-title" data-split>{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  );
}
