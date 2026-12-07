import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { STORE_BASE, ENVIO_GRATIS_DESDE, calcularEnvio, fmtPrice } from "./storeConfig";

export default function CartPage() {
  const {
    items,
    subtotal,
    coupon,
    discountAmount,
    subtotalConDescuento,
    applyCoupon,
    removeCoupon,
    updateQty,
    removeItem,
    clearCart
  } = useCart();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState(null);

  const envio = calcularEnvio(subtotal);
  const faltaEnvioGratis = ENVIO_GRATIS_DESDE - subtotal;
  const totalFinal = (subtotalConDescuento ?? subtotal) + envio;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    setCouponInput("");
  };

  if (items.length === 0) {
    return (
      <section className="st-section st-center">
        <h1 className="st-title">Tu carrito está vacío</h1>
        <p className="st-empty">Agrega productos desde el catálogo para comenzar.</p>
        <Link to={STORE_BASE} className="st-btn st-btn-red">Ir al catálogo</Link>
      </section>
    );
  }

  return (
    <section className="st-section">
      <h1 className="st-title">Carrito <small>カート</small></h1>

      <div className="st-cart-layout">
        <ul className="st-cart-list">
          {items.map((it) => (
            <li key={it.id} className="st-cart-item">
              <img src={it.imagen} alt={it.nombre} />
              <div className="st-cart-info">
                <Link to={`${STORE_BASE}/producto/${it.id}`}>{it.nombre}</Link>
                <small>{fmtPrice(it.precio)} c/u</small>
                <button className="st-link-btn" onClick={() => removeItem(it.id)}>Eliminar</button>
              </div>
              <div className="st-qty st-qty-sm">
                <button onClick={() => updateQty(it.id, it.cantidad - 1)} aria-label="Restar">−</button>
                <span>{it.cantidad}</span>
                <button
                  onClick={() => updateQty(it.id, it.cantidad + 1)}
                  disabled={it.cantidad >= it.stock}
                  aria-label="Sumar"
                >+</button>
              </div>
              <b className="st-cart-line">{fmtPrice(it.precio * it.cantidad)}</b>
            </li>
          ))}
          <li>
            <button className="st-link-btn" onClick={clearCart}>Vaciar carrito</button>
          </li>
        </ul>

        <aside className="st-summary">
          <h3>Resumen</h3>
          <div className="st-summary-row"><span>Subtotal</span><span>{fmtPrice(subtotal)}</span></div>

          {/* Fila de descuento si hay cupón activo */}
          {coupon && discountAmount > 0 && (
            <div className="st-summary-row" style={{ color: "#16a34a", fontWeight: "700" }}>
              <span>Descuento ({coupon.code} -{coupon.discountPercent}%)</span>
              <span>-{fmtPrice(discountAmount)}</span>
            </div>
          )}

          <div className="st-summary-row"><span>Envío</span><span>{envio === 0 ? "Gratis" : fmtPrice(envio)}</span></div>

          {faltaEnvioGratis > 0 && (
            <p className="st-hint">Agrega {fmtPrice(faltaEnvioGratis)} más para envío gratis.</p>
          )}

          {/* Caja de Cupón de Descuento */}
          <div style={{ margin: "1rem 0", padding: "0.85rem", background: "#f8fafc", borderRadius: "10px", border: "1px dashed #cbd5e1" }}>
            {coupon ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontSize: "0.82rem", color: "#15803d", fontWeight: "700" }}>✓ Cupón {coupon.code} activo</span>
                  <div style={{ fontSize: "0.74rem", color: "#64748b" }}>40% de descuento en tu compra</div>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  style={{ background: "none", border: "none", color: "#ef4444", fontSize: "0.76rem", cursor: "pointer", fontWeight: "600" }}
                >
                  Quitar
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} style={{ display: "flex", gap: "0.4rem" }}>
                <input
                  type="text"
                  placeholder="Cupón (ej. HIKARI40)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  style={{ flex: 1, padding: "0.45rem 0.65rem", fontSize: "0.82rem", borderRadius: "6px", border: "1px solid #cbd5e1", textTransform: "uppercase" }}
                />
                <button
                  type="submit"
                  style={{ background: "#dc2626", color: "#fff", border: "none", padding: "0.45rem 0.8rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "700", cursor: "pointer" }}
                >
                  Aplicar
                </button>
              </form>
            )}
            {couponFeedback && (
              <div style={{ fontSize: "0.74rem", marginTop: "0.4rem", color: couponFeedback.success ? "#16a34a" : "#dc2626", fontWeight: "600" }}>
                {couponFeedback.message}
              </div>
            )}
          </div>

          <div className="st-summary-row st-summary-total"><span>Total</span><span>{fmtPrice(totalFinal)}</span></div>
          <button className="st-btn st-btn-red st-btn-block" onClick={() => navigate(`${STORE_BASE}/checkout`)}>
            Continuar al pago
          </button>
          <Link to={STORE_BASE} className="st-link-btn">← Seguir comprando</Link>
        </aside>
      </div>
    </section>
  );
}

