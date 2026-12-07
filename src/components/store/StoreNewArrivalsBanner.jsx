import { Link } from "react-router-dom";
import stagePcBanner from "../../assets/ropa/STAGE.png";
import humanMobileBanner from "../../assets/ropa/HUMAN.png";
import "./StoreNewArrivalsBanner.css";

export default function StoreNewArrivalsBanner({
  badgeText = "¡LO NUEVO QUE LLEGÓ A LA TIENDA!",
  titlePrefix = "Drop Exclusivo:",
  titleHighlight = "j-hope (BTS)",
  description = "Colección oficial Human Hope & Hope On The Stage. Playeras Human Made, sudaderas térmicas y calzado urbano ya disponibles en HIKARI.",
  linkTo = "/tienda?seccion=ropa",
  showMeta = true,
  compact = false,
}) {
  return (
    <section className={`st-arrivals-banner-section ${compact ? "st-arrivals-compact" : ""}`} aria-label="Novedades recién llegadas a la tienda">
      {showMeta && (
        <div className="st-arrivals-header">
          <div className="st-arrivals-badge">
            <span className="st-arrivals-badge-dot" />
            {badgeText}
          </div>
          <h2 className="st-arrivals-title">
            {titlePrefix} <span>{titleHighlight}</span>
          </h2>
          <p className="st-arrivals-desc">{description}</p>
        </div>
      )}

      <Link
        to={linkTo}
        className="st-arrivals-card"
        title="Ver colección j-hope en tienda"
      >
        {/* 
          TAG PICTURE RESPONSIVO:
          - En móviles (<= 768px): Carga HUMAN.png en formato vertical 9:16
          - En PC (> 768px): Carga STAGE.png en formato panorámico 2:1
        */}
        <picture className="st-arrivals-picture">
          <source media="(max-width: 768px)" srcSet={humanMobileBanner} />
          <img
            src={stagePcBanner}
            alt="Lo nuevo que llegó a la tienda - j-hope Hope on the Stage & Human Hope"
            className="st-arrivals-img"
            loading="eager"
          />
        </picture>
      </Link>
    </section>
  );
}
