import { useState, useRef, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import cardVideoDesktop from "../../assets/HIKARI_card_product_animation_13579c90.mp4";
import cardVideoMobile from "../../assets/card v.mp4";
import tarjetaPoster from "../../assets/tarjeta.png";
import "./HikariCardPromoBanner.css";

export default function HikariCardPromoBanner({
  videoDesktop = cardVideoDesktop,
  videoMobile = cardVideoMobile,
  poster = tarjetaPoster,
  onAdded
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isMobileScreen, setIsMobileScreen] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth <= 768;
    }
    return false;
  });
  const [agregado, setAgregado] = useState(false);
  const { addItem } = useCart();

  // Detección responsive para usar card v.mp4 en horizontal en celulares
  useEffect(() => {
    const handleResize = () => {
      setIsMobileScreen(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentVideoSrc = isMobileScreen && videoMobile ? videoMobile : videoDesktop;

  // Auto-play al montar o cambiar el video
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [currentVideoSrc]);

  // Rendimiento: Pausar reproducción cuando el banner no está visible en pantalla
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    if (videoRef.current) {
      const nextState = !videoRef.current.muted;
      videoRef.current.muted = nextState;
      setIsMuted(nextState);
    }
  };

  const handleAddToCart = () => {
    const cardProd = {
      id: "hikari-card-001",
      sku: "HKR-CRD-GIFT-01",
      nombre: "Tarjeta de Recarga Oficial HIKARI (Gift Card)",
      precio: 500.00,
      imagen: poster,
      categoria: "accesorios",
      subcategoria: "Gift Cards",
      stock: 150
    };
    addItem(cardProd, 1);
    onAdded?.(cardProd);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2400);
  };

  return (
    <section className="hk-store-hero-banner" ref={containerRef} aria-label="Tarjeta HIKARI">
      <div className="hk-split-banner-container">
        {/* Columna Izquierda: Texto y Botón de compra */}
        <div className="hk-split-banner-content">
          <div className="hk-split-banner-badge">
            <span className="hk-split-hanko">光</span>
            <span>OFICIAL STORE · GIFT CARD</span>
          </div>

          <h2 className="hk-split-banner-title">
            COMPRA TU TARJETA HIKARI Y RECARGA CUANDO QUIERAS
          </h2>

          <p className="hk-split-banner-desc">
            Úsala para tus compras favoritas de K-Pop, ropa, manga y figuras, o regálasela a esa persona especial. Sin comisiones ni fecha de vencimiento.
          </p>

          <div className="hk-split-banner-actions">
            <button
              type="button"
              className={`hk-split-btn-buy ${agregado ? "is-added" : ""}`}
              onClick={handleAddToCart}
            >
              <span>{agregado ? "✓ ¡Agregada al carrito!" : "🛒 Agregar al carrito"}</span>
            </button>
            <span className="hk-split-note">
              💳 Saldo $500 MXN · Válida en toda la tienda
            </span>
          </div>
        </div>

        {/* Columna Derecha: Video del banner */}
        <div className="hk-split-banner-media">
          <div className={`hk-store-hero-wrapper ${isMobileScreen ? "is-vertical" : "is-desktop"}`}>
            <video
              key={currentVideoSrc}
              ref={videoRef}
              src={currentVideoSrc}
              className="hk-store-hero-video"
              poster={poster}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
            >
              <source src={currentVideoSrc} type="video/mp4" />
              Tu navegador no soporta reproducción de video HTML5.
            </video>

            <button
              type="button"
              className="hk-store-hero-sound-toggle"
              onClick={toggleSound}
              title={isMuted ? "Activar audio" : "Silenciar audio"}
              aria-label={isMuted ? "Activar audio" : "Silenciar audio"}
            >
              <span aria-hidden="true">{isMuted ? "🔇" : "🔊"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
