import { Reveal } from "./Motion";

export default function SectionIntro({
  eyebrow,
  title,
  description,
  action = null,
  align = "left",
  className = "",
}) {
  const centerClass = align === "center" ? "section-intro-center" : "";

  return (
    <Reveal className={`section-intro ${centerClass} ${className}`.trim()}>
      <div className="section-intro-body">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2 className="section-title">{title}</h2>
        {description ? <p className="section-copy mt-5">{description}</p> : null}
      </div>
      {action ? <div className="section-intro-action">{action}</div> : null}
    </Reveal>
  );
}
