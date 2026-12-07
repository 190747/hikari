import { Link } from "react-router-dom";

export default function LanguageCard({ language }) {
  const { slug, accent, lang, name, native, romanized, glyph, floating, script, interest, description, highlights, cta, path } = language;
  const titleId = `academy-card-${slug}-title`;

  return (
    <article className={`ac-card ac-card--${accent} ac-reveal`} aria-labelledby={titleId}>
      <div className="ac-card-art" aria-hidden="true">
        <span className="ac-card-glyph ac-float" lang={lang}>{glyph}</span>
        {floating.map((g, i) => (
          <span key={i} className={`ac-mini ac-mini-${i} ac-float`} lang={lang}>{g}</span>
        ))}
      </div>

      <div className="ac-card-tags">
        <span className="ac-badge">{script}</span>
        <span className="ac-badge ac-badge--ghost">{interest}</span>
      </div>

      <p className="ac-card-native" lang={lang}>
        {native} <small>· {romanized}</small>
      </p>
      <h2 id={titleId} className="ac-card-title">{name}</h2>
      <p className="ac-card-desc">{description}</p>

      <ul className="ac-chips" aria-label={`Lo que aprenderás en ${name}`}>
        {highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <Link to={path} id={`academy-start-${slug}`} className="ac-btn" aria-label={`${cta}: curso de ${name}`}>
        {cta} <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
