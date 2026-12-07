import animeBannerMovil from "../../assets/anime/b1.png";
import animeBannerPc from "../../assets/anime/b2.png";
import "./AnimeBanner.css";

export default function AnimeBanner() {
  return (
    <section className="st-anime-banner-wrap" aria-label="Colección Oficial Anime y Manga">
      <div className="st-anime-banner-header">
        <span className="st-anime-banner-badge">
          <span className="st-anime-banner-dot" />
          ⚔️ COLECCIÓN ANIME &amp; MANGA · EDICIÓN DE COLECCIONISTAS
        </span>
        <h2 className="st-anime-banner-title">
          Figuras, Tomos &amp; Universos <span>Shonen</span>
        </h2>
        <p className="st-anime-banner-sub">
          Ediciones oficiales importadas de Japón: One Piece, Chainsaw Man, Dragon Ball, Naruto y más.
        </p>
      </div>

      <div className="st-anime-banner-card">
        {/*
          TAG PICTURE RESPONSIVO:
          - En móviles (<= 768px): Carga b1.png (Chainsaw Man vertical 1080x1920)
          - En PC (> 768px): Carga b2.png (One Piece panorámico 3780x1890)
        */}
        <picture className="st-anime-banner-picture">
          <source media="(max-width: 768px)" srcSet={animeBannerMovil} />
          <img
            src={animeBannerPc}
            alt="Colección Anime y Manga HIKARI - One Piece y Chainsaw Man"
            className="st-anime-banner-img"
            loading="eager"
          />
        </picture>
      </div>
    </section>
  );
}
