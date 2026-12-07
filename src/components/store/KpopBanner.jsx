import btsPc from "../../assets/k-pop/h4.png";
import btsMovil from "../../assets/k-pop/1h.png";
import ateezPc from "../../assets/k-pop/h5.png";
import ateezMovil from "../../assets/k-pop/2h.png";
import "./KpopBanner.css";

const KPOP_BANNERS = {
  bts: {
    badge: "💜 HIKARI K-POP STORE · COLECCIÓN BTS",
    title: "Álbumes, Vinilos & ARMY Bomb Oficiales",
    subtitle: "Descubre en esta sección de HIKARI Shop las ediciones de colección de BTS ('Proof', 'D-DAY', 'Hope On The Street'), lightsticks originales y artículos importados directo desde Corea del Sur.",
    pcImg: btsPc,
    movilImg: btsMovil,
    alt: "Colección Oficial BTS en HIKARI K-Pop Store"
  },
  ateez: {
    badge: "🏴‍☠️ HIKARI K-POP STORE · LIGHTSTICKS & BOX SETS",
    title: "ATEEZ, Stray Kids & Ediciones de Gira",
    subtitle: "Ilumina cada concierto y completa tu vitrina con la Lightiny oficial de ATEEZ, los box sets especiales de Stray Kids y photobooks de gira disponibles aquí en HIKARI.",
    pcImg: ateezPc,
    movilImg: ateezMovil,
    alt: "Colección Oficial ATEEZ y K-Pop en HIKARI Store"
  }
};

export default function KpopBanner({ variant = "bts" }) {
  const data = KPOP_BANNERS[variant] || KPOP_BANNERS.bts;

  return (
    <section className={`st-kpop-banner-wrap st-kpop-banner-${variant}`} aria-label={data.alt}>
      <div className="st-kpop-banner-header">
        <span className="st-kpop-banner-badge">
          <span className="st-kpop-banner-dot" />
          {data.badge}
        </span>
        <h2 className="st-kpop-banner-title">{data.title}</h2>
        <p className="st-kpop-banner-sub">{data.subtitle}</p>
      </div>

      <div className="st-kpop-banner-card">
        {/*
          TAG PICTURE RESPONSIVO:
          - En móviles (<= 768px): Carga 1h.png (BTS) o 2h.png (ATEEZ) en formato vertical 1080x1920
          - En PC (> 768px): Carga h4.png (BTS) o h5.png (ATEEZ) en formato panorámico 3780x1890
        */}
        <picture className="st-kpop-banner-picture">
          <source media="(max-width: 768px)" srcSet={data.movilImg} />
          <img
            src={data.pcImg}
            alt={data.alt}
            className="st-kpop-banner-img"
            loading={variant === "bts" ? "eager" : "lazy"}
          />
        </picture>
      </div>
    </section>
  );
}
