import React, { useState } from "react";
import { Link } from "react-router-dom";
import { STORE_BASE, fmtPrice } from "./storeConfig";
import logoImg from "../../assets/logoh.png";
import kikiImg from "../../assets/kiki.jpeg";
import "./OrderTicket.css";

/**
 * Ticket Oficial de Compra HIKARI (Receipt / Comprobante Electrónico)
 * Diseñado con estética formal de recibo impreso japonés de alta fidelidad,
 * tabla desglosada, código de barras SVG, datos de envío y botón de impresión.
 */
export default function OrderTicket({ pedido }) {
  const [copied, setCopied] = useState(false);

  if (!pedido) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyFolio = async () => {
    try {
      await navigator.clipboard.writeText(pedido.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      console.warn("No se pudo copiar el folio:", err);
    }
  };

  // Desglose de impuestos (IVA 16% incluido en los precios oficiales)
  const ivaEstimado = Math.round((pedido.subtotal - pedido.subtotal / 1.16) * 100) / 100;
  const numAutorizacion = `AUT-${String(pedido.id).replace(/\D/g, "").padEnd(6, "8").slice(0, 6)}`;

  return (
    <div className="st-ticket-wrapper">
      <article className="st-ticket" id="hikari-order-ticket">
        <div className="st-ticket-cutout-top" />

        {/* ===================================================================
            1. ENCABEZADO FISCAL & COMERCIAL DEL TICKET CON KIKI
           =================================================================== */}
        <header className="st-ticket-header">
          <div className="st-ticket-kiki-top-wrap">
            <img src={kikiImg} alt="KIKI - Mascota Oficial HIKARI" className="st-ticket-kiki-top-img" />
            <span className="st-ticket-kiki-top-seal" title="Sello Oficial HIKARI">光</span>
          </div>
          <h2 className="st-ticket-store-name">HIKARI STORE</h2>
          <p className="st-ticket-subname">ヒカリ公式ストア · Ecosistema Cultural &amp; Tienda Oficial</p>
          <span className="st-ticket-doc-title">Comprobante Oficial de Compra</span>
        </header>

        {/* ===================================================================
            2. METADATOS DE LA OPERACIÓN (FOLIO, FECHA, DIRECCIÓN, CLIENTE)
           =================================================================== */}
        <section className="st-ticket-meta-grid">
          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Folio de Orden</span>
            <span className="st-ticket-meta-val is-folio">#{pedido.id}</span>
          </div>

          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Estado de Transacción</span>
            <span className="st-ticket-meta-val is-status">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              APROBADA Y PAGADA
            </span>
          </div>

          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Fecha y Hora</span>
            <span className="st-ticket-meta-val">{pedido.fecha || "Fecha reciente"}</span>
          </div>

          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Método de Pago</span>
            <span className="st-ticket-meta-val">{pedido.metodoPago || "Tarjeta Débito/Crédito"}</span>
          </div>

          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Cliente Titular</span>
            <span className="st-ticket-meta-val">{pedido.cliente}</span>
          </div>

          <div className="st-ticket-meta-item">
            <span className="st-ticket-meta-label">Correo Registrado</span>
            <span className="st-ticket-meta-val">{pedido.correo}</span>
          </div>

          {pedido.direccion && (
            <div className="st-ticket-meta-item" style={{ gridColumn: "1 / -1" }}>
              <span className="st-ticket-meta-label">Destino de Entrega (Envío Nacional)</span>
              <span className="st-ticket-meta-val">
                {pedido.direccion.calle}, {pedido.direccion.ciudad}, {pedido.direccion.estado}, C.P. {pedido.direccion.cp}
                {pedido.direccion.telefono ? ` · Tel: ${pedido.direccion.telefono}` : ""}
              </span>
            </div>
          )}
        </section>

        {/* ===================================================================
            3. TABLA DE ARTÍCULOS DETALLADA
           =================================================================== */}
        <section className="st-ticket-body">
          <div className="st-ticket-table-title">Detalle de Artículos Adquiridos</div>
          <table className="st-ticket-items-table">
            <thead>
              <tr>
                <th className="col-qty">Cant</th>
                <th>Descripción</th>
                <th className="col-price">Importe</th>
              </tr>
            </thead>
            <tbody>
              {(pedido.items || []).map((it) => (
                <tr key={it.id}>
                  <td className="col-qty">{it.cantidad}</td>
                  <td className="col-desc">
                    {it.nombre}
                    <span className="st-ticket-item-sub">
                      Precio unitario: {fmtPrice(it.precio)}
                    </span>
                  </td>
                  <td className="col-price">{fmtPrice(it.precio * it.cantidad)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ===================================================================
            4. DESGLOSE ECONÓMICO Y TOTALES
           =================================================================== */}
        <section className="st-ticket-totals-box">
          <div className="st-ticket-totals-row">
            <span>Subtotal de productos</span>
            <strong>{fmtPrice(pedido.subtotal)}</strong>
          </div>

          <div className="st-ticket-totals-row">
            <span>Costo de envío a domicilio</span>
            <strong>{pedido.envioCosto === 0 ? "Gratis (Cortesía)" : fmtPrice(pedido.envioCosto)}</strong>
          </div>

          <div className="st-ticket-totals-row">
            <span>IVA (16% incluido)</span>
            <span>{fmtPrice(ivaEstimado)}</span>
          </div>

          <div className="st-ticket-totals-row">
            <span>No. de Autorización Bancaria</span>
            <span style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>{numAutorizacion}</span>
          </div>

          <div className="st-ticket-totals-row is-grand-total">
            <span>TOTAL PAGADO</span>
            <span className="total-amount">{fmtPrice(pedido.total)}</span>
          </div>
        </section>

        {/* ===================================================================
            5. CÓDIGO DE BARRAS & CIERRE FORMAL
           =================================================================== */}
        <footer className="st-ticket-footer">
          <div className="st-ticket-barcode-wrap" aria-label={`Código de barras de la orden ${pedido.id}`}>
            {/* Código de barras vectorial generado */}
            <svg className="st-ticket-barcode-svg" viewBox="0 0 260 50" fill="currentColor">
              {/* Patrón estético de barras verticales */}
              <rect x="0" y="0" width="3" height="42" />
              <rect x="5" y="0" width="2" height="42" />
              <rect x="9" y="0" width="4" height="42" />
              <rect x="15" y="0" width="1" height="42" />
              <rect x="18" y="0" width="3" height="42" />
              <rect x="23" y="0" width="2" height="42" />
              <rect x="28" y="0" width="5" height="42" />
              <rect x="35" y="0" width="2" height="42" />
              <rect x="39" y="0" width="4" height="42" />
              <rect x="45" y="0" width="1" height="42" />
              <rect x="48" y="0" width="3" height="42" />
              <rect x="54" y="0" width="2" height="42" />
              <rect x="58" y="0" width="5" height="42" />
              <rect x="65" y="0" width="2" height="42" />
              <rect x="70" y="0" width="3" height="42" />
              <rect x="75" y="0" width="1" height="42" />
              <rect x="78" y="0" width="4" height="42" />
              <rect x="84" y="0" width="2" height="42" />
              <rect x="88" y="0" width="3" height="42" />
              <rect x="94" y="0" width="5" height="42" />
              <rect x="101" y="0" width="2" height="42" />
              <rect x="105" y="0" width="3" height="42" />
              <rect x="110" y="0" width="1" height="42" />
              <rect x="113" y="0" width="4" height="42" />
              <rect x="120" y="0" width="2" height="42" />
              <rect x="124" y="0" width="4" height="42" />
              <rect x="130" y="0" width="2" height="42" />
              <rect x="134" y="0" width="3" height="42" />
              <rect x="140" y="0" width="5" height="42" />
              <rect x="147" y="0" width="1" height="42" />
              <rect x="150" y="0" width="3" height="42" />
              <rect x="155" y="0" width="2" height="42" />
              <rect x="160" y="0" width="4" height="42" />
              <rect x="166" y="0" width="2" height="42" />
              <rect x="170" y="0" width="5" height="42" />
              <rect x="177" y="0" width="1" height="42" />
              <rect x="180" y="0" width="3" height="42" />
              <rect x="185" y="0" width="2" height="42" />
              <rect x="190" y="0" width="4" height="42" />
              <rect x="196" y="0" width="3" height="42" />
              <rect x="201" y="0" width="1" height="42" />
              <rect x="205" y="0" width="4" height="42" />
              <rect x="211" y="0" width="2" height="42" />
              <rect x="215" y="0" width="5" height="42" />
              <rect x="222" y="0" width="2" height="42" />
              <rect x="226" y="0" width="3" height="42" />
              <rect x="231" y="0" width="1" height="42" />
              <rect x="234" y="0" width="4" height="42" />
              <rect x="240" y="0" width="2" height="42" />
              <rect x="245" y="0" width="3" height="42" />
              <rect x="250" y="0" width="2" height="42" />
              <rect x="254" y="0" width="4" height="42" />
            </svg>
            <span className="st-ticket-barcode-digits">*{pedido.id}*</span>
          </div>

          <p className="st-ticket-appreciation">¡Gracias por tu compra en HIKARI!</p>
          <p className="st-ticket-japanese-thanks">誠にありがとうございます</p>
          <p className="st-ticket-legal-text">
            Conserva este ticket como tu comprobante oficial de compra y garantía.
            Tus productos serán preparados y despachados en almacén en las próximas 24 horas hábiles.
          </p>

          {/* ===================================================================
              CIERRE CON MASCOTA KIKI & LOGO OFICIAL HIKARI
             =================================================================== */}
          <div className="st-ticket-mascot-section">
            <div className="st-ticket-kiki-card">
              <div className="st-ticket-kiki-avatar-wrap">
                <img src={kikiImg} alt="KIKI - Mascota Oficial HIKARI" className="st-ticket-kiki-img" />
                <span className="st-ticket-kiki-badge">KIKI</span>
              </div>
              <div className="st-ticket-kiki-message">
                <span className="st-ticket-kiki-name">KIKI · スマートペット (Smart Pet Oficial)</span>
                <p className="st-ticket-kiki-speech">
                  «¡Muchas gracias por apoyar a HIKARI! Estoy supervisando el empaque de tus productos para que lleguen perfectos y seguros hasta tu puerta.»
                </p>
              </div>
            </div>

            <div className="st-ticket-brand-closure">
              <img src={logoImg} alt="HIKARI Logo" className="st-ticket-brand-logo" />
              <div className="st-ticket-brand-text">
                <strong>HIKARI 光 ECOSYSTEM</strong>
                <span>Garantía de Satisfacción &amp; Autenticidad Oficial</span>
              </div>
            </div>
          </div>
        </footer>
      </article>

      {/* ===================================================================
          BARRA DE ACCIONES (IMPRIMIR / COPIAR / NAVEGACIÓN)
         =================================================================== */}
      <div className="st-ticket-actions-bar">
        <button type="button" className="st-ticket-btn-print" onClick={handlePrint}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Imprimir Ticket / Guardar PDF
        </button>

        <button type="button" className="st-ticket-btn-secondary" onClick={handleCopyFolio}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          {copied ? "¡Folio Copiado!" : "Copiar Folio"}
        </button>

        <Link to={`${STORE_BASE}/mis-pedidos`} className="st-ticket-btn-secondary">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          Ver Mis Pedidos
        </Link>

        <Link to={STORE_BASE} className="st-ticket-btn-secondary">
          Seguir Comprando →
        </Link>
      </div>
    </div>
  );
}

