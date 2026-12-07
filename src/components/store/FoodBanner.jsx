import oreoBtsPc from "../../assets/comida/Banner Nueva Temporada Moda Moderno Amarillo Y Gris.png";
import oreoBtsMovil from "../../assets/comida/THE JK EFFECT.png";
import aespaRamyunPc from "../../assets/comida/Banner Nueva Temporada Moda Moderno Amarillo Y Gris (1).png";
import aespaRamyunMovil from "../../assets/comida/THE JK EFFECT (1).png";
import "./FoodBanner.css";

const BANNERS_MAP = {
  oreo: {
    badge: "✨ COLABORACIÓN ESPECIAL · SNACKS COREANOS",
    title: "OREO × BTS",
    subtitle: "Edición limitada morada y snacks exclusivos recién importados.",
    pcImg: oreoBtsPc,
    movilImg: oreoBtsMovil,
    alt: "OREO x BTS Edición Especial en HIKARI"
  },
  aespa: {
    badge: "🔥 RAMEN & COMIDA COREANA · NONGSHIM",
    title: "SHIN RAMYUN × aespa",
    subtitle: "Sabor auténtico de Seúl, bebidas y dulces asiáticos para tu despensa.",
    pcImg: aespaRamyunPc,
    movilImg: aespaRamyunMovil,
    alt: "Shin Ramyun x aespa en HIKARI"
  }
};

export default function FoodBanner({ variant = "oreo", showHeader = true }) {
  const data = BANNERS_MAP[variant] || BANNERS_MAP.oreo;

  return (
    <section className={`st-food-banner-wrap st-food-banner-${variant}`} aria-label={data.alt}>
      {showHeader && (
        <div className="st-food-banner-header">
          <span className="st-food-banner-badge">
            <span className="st-food-banner-dot" />
            {data.badge}
          </span>
          <h2 className="st-food-banner-title">{data.title}</h2>
          <p className="st-food-banner-sub">{data.subtitle}</p>
        </div>
      )}

      <div className="st-food-banner-card">
        <picture className="st-food-banner-picture">
          <source media="(max-width: 768px)" srcSet={data.movilImg} />
          <img
            src={data.pcImg}
            alt={data.alt}
            className="st-food-banner-img"
            loading="lazy"
          />
        </picture>
      </div>
    </section>
  );
}
