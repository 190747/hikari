import React from "react";
import "./InteractivePaymentCard.css";

/**
 * Tarjeta de débito/crédito interactiva formal con acabado metálico/titanio
 * y animación 3D de giro (flip) al enfocar el CVC.
 */
export default function InteractivePaymentCard({
  cardNumber = "",
  cardName = "",
  cardExpiry = "",
  cardCvc = "",
  isFlipped = false,
  cardBrand = "generic",
  variant = "bank"
}) {
  const isHikari = variant === "hikari";

  // Formatear visualmente en 4 bloques de 4 dígitos (o formato HKR-XXXX-XXXX-XXXX)
  const formatCardNumberDisplay = (num) => {
    if (isHikari) {
      const val = (num || "").trim().toUpperCase();
      return val || "HKR-••••-••••-••••";
    }
    const clean = (num || "").replace(/\s/g, "");
    let blocks = [];
    for (let i = 0; i < 16; i += 4) {
      const part = clean.slice(i, i + 4);
      if (part.length > 0) {
        const padded = part.padEnd(4, "•");
        blocks.push(padded);
      } else {
        blocks.push("••••");
      }
    }
    return blocks.join(" ");
  };

  const displayName = cardName.trim()
    ? cardName.toUpperCase()
    : isHikari
    ? "TARJETA OFICIAL HIKARI"
    : "NOMBRE DEL TITULAR";
  const displayExpiry = cardExpiry.trim() ? cardExpiry : isHikari ? "$0.00 MXN" : "MM/AA";
  const displayCvc = cardCvc.trim() ? cardCvc : isHikari ? "••••" : "•••";
  const effectiveBrand = isHikari ? "hikari" : cardBrand;

  return (
    <div className="hik-card-viewport">
      <div className={`hik-card-inner ${isFlipped ? "is-flipped" : ""}`}>
        
        {/* ===================================================================
            CARA FRONTAL (FRONT)
           =================================================================== */}
        <div className={`hik-card-face hik-card-front brand-${effectiveBrand}`}>
          <div className="hik-card-metallic-sheen" aria-hidden="true" />
          <div className="hik-card-fine-lines" aria-hidden="true" />

          {/* Fila superior: Chip EMV, Contactless y Denominación */}
          <div className="hik-card-top-row">
            <div className="hik-card-chip-group">
              {/* Chip metálico formal */}
              <div className="hik-card-chip">
                <span className="hik-chip-cut c1" />
                <span className="hik-chip-cut c2" />
                <span className="hik-chip-cut c3" />
                <span className="hik-chip-cut c4" />
              </div>
              {/* Icono vectorial Contactless */}
              <svg className="hik-card-contactless" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M7 16.5a6 6 0 0 1 0-9" />
                <path d="M11 19.5a10 10 0 0 0 0-15" />
                <path d="M15 22a14 14 0 0 0 0-20" />
              </svg>
            </div>

            <div className="hik-card-header-meta">
              <span className="hik-card-classification">{isHikari ? "GIFT CARD" : "DEBIT"}</span>
              <span className="hik-card-institution">{isHikari ? "HIKARI OFFICIAL" : "HIKARI FINANCIAL"}</span>
            </div>
          </div>

          {/* Número de Tarjeta */}
          <div className={`hik-card-number ${isHikari ? "is-hikari-code" : ""}`} aria-label="Número de tarjeta">
            {formatCardNumberDisplay(cardNumber)}
          </div>

          {/* Fila Inferior: Titular, Expiración/Saldo y Marca */}
          <div className="hik-card-bottom-row">
            <div className="hik-card-col">
              <span className="hik-card-label">{isHikari ? "ESTADO" : "CARDHOLDER"}</span>
              <span className="hik-card-val cardholder-text">{displayName}</span>
            </div>

            <div className="hik-card-col">
              <span className="hik-card-label">{isHikari ? "SALDO" : "EXPIRES"}</span>
              <span className="hik-card-val">{displayExpiry}</span>
            </div>

            <div className="hik-card-brand-box">
              {isHikari && (
                <span className="formal-brand-text brand-hikari-tag">HIKARI 光</span>
              )}
              {!isHikari && cardBrand === "visa" && (
                <span className="formal-brand-text brand-visa">VISA</span>
              )}
              {!isHikari && cardBrand === "mastercard" && (
                <div className="formal-mc-badge" aria-label="Mastercard">
                  <span className="mc-shape mc-shape-red" />
                  <span className="mc-shape mc-shape-orange" />
                </div>
              )}
              {!isHikari && cardBrand === "amex" && (
                <span className="formal-brand-text brand-amex">AMEX</span>
              )}
              {!isHikari && cardBrand === "generic" && (
                <div className="formal-generic-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="5" width="20" height="14" rx="3" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  <span>CARD</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ===================================================================
            CARA POSTERIOR (BACK)
           =================================================================== */}
        <div className={`hik-card-face hik-card-back ${isHikari ? "brand-hikari-back" : ""}`}>
          <div className="hik-card-black-stripe" />

          <div className="hik-card-security-strip-wrap">
            <div className="hik-card-security-strip">
              <div className="security-hash-pattern" />
              <span className="security-authorized-caption">
                {isHikari ? "HIKARI OFFICIAL GIFT CARD · PIN PROTEGIDO" : "AUTHORIZED SIGNATURE · NOT VALID UNLESS SIGNED"}
              </span>
            </div>
            <div className="hik-card-cvc-panel">
              <span className="cvc-subheading">{isHikari ? "PIN" : "CVC / CVV"}</span>
              <span className="cvc-digits">{displayCvc}</span>
            </div>
          </div>

          <div className="hik-card-back-footer">
            <p className="hik-card-legal-note">
              {isHikari
                ? "Tarjeta oficial recargable de HIKARI Store. Válida para compras de K-Pop, anime, ropa y coleccionables sin comisiones."
                : "Esta tarjeta es emitida y protegida bajo estándares bancarios internacionales PCI-DSS Nivel 1. Para soporte y validación de operaciones, comuníquese con HIKARI Shop."}
            </p>
            <div className="hik-card-back-meta">
              <span className="hik-card-back-seal">{isHikari ? "HIKARI REWARDS" : "HIKARI SECURE PAY"}</span>
              <span className="hik-card-back-indicator">{isHikari ? "OFFICIAL CARD" : "GLOBAL NETWORK"}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
