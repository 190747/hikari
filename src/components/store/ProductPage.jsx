import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EcosystemService } from "../../services/hikariEcosystemService";
import { useCart } from "../../context/CartContext";
import ProductCard from "./ProductCard";
import { STORE_BASE, fmtPrice } from "./storeConfig";
import { useToast } from "./useToast";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast, showToast } = useToast();
  const [cantidad, setCantidad] = useState(1);

  const productos = useMemo(() => EcosystemService.getProductos(), []);
  const prod = productos.find((p) => p.id === id);

  const [tallaSeleccionada, setTallaSeleccionada] = useState(() => prod?.tallas?.[0] || null);

  if (!prod) {
    return (
      <section className="st-section">
        <p className="st-empty">Este producto no existe o fue retirado.</p>
        <Link to={STORE_BASE} className="st-btn">Volver al catálogo</Link>
      </section>
    );
  }

  const agotado = prod.stock <= 0;
  const relacionados = productos.filter((p) => p.categoria === prod.categoria && p.id !== prod.id).slice(0, 4);

  const agregar = (irAlCarrito = false) => {
    const itemConTalla = tallaSeleccionada
      ? { ...prod, talla: tallaSeleccionada, nombre: `${prod.nombre} (Talla ${tallaSeleccionada})` }
      : prod;

    addItem(itemConTalla, cantidad);
    if (irAlCarrito) navigate(`${STORE_BASE}/carrito`);
    else showToast(`${cantidad} × "${itemConTalla.nombre}" agregado al carrito`);
  };

  return (
    <section className="st-section st-detail-section">
      <nav className="st-breadcrumb" aria-label="Ruta de navegación">
        <Link to={STORE_BASE}>Tienda</Link>
        <span className="st-bc-sep">/</span>
        <Link to={`${STORE_BASE}?seccion=${prod.categoria}`}>{prod.categoria.toUpperCase()}</Link>
        <span className="st-bc-sep">/</span>
        <span className="st-bc-current">{prod.nombre}</span>
      </nav>

      <div className="st-detail">
        <div className="st-detail-gallery">
          <div className="st-detail-media-card">
            <img src={prod.imagen} alt={prod.nombre} className="st-detail-img-main" />
            <div className="st-detail-badges">
              {prod.novedad && <span className="st-tag-new">NEW</span>}
              {prod.destacado && !prod.novedad && <span className="st-tag-hot">BEST</span>}
            </div>
          </div>

          <div className="st-detail-trust-badges">
            <div className="st-trust-item">
              <span className="st-trust-icon">✓</span>
              <div>
                <strong>100% Original Oficial</strong>
                <small>Garantía de calidad HIKARI</small>
              </div>
            </div>
            <div className="st-trust-item">
              <span className="st-trust-icon">✈</span>
              <div>
                <strong>Importación Directa</strong>
                <small>Envíos protegidos a todo México</small>
              </div>
            </div>
          </div>
        </div>

        <div className="st-detail-info">
          <div className="st-detail-header">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
              <span className="st-detail-cat">{prod.categoria.toUpperCase()} · {prod.subcategoria}</span>
              {prod.sku && <span className="st-sku-pill">SKU: {prod.sku}</span>}
            </div>
            <h1 className="st-detail-name">{prod.nombre}</h1>
            {prod.artista && (
              <p className="st-detail-artist">
                Colección oficial: <strong>{prod.artista}</strong>
              </p>
            )}

            <div className="st-detail-price-box">
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem" }}>
                <span className="st-detail-price">{fmtPrice(prod.precio)}</span>
                {prod.precioAnterior && (
                  <span className="st-detail-old-price">{fmtPrice(prod.precioAnterior)}</span>
                )}
              </div>
              <span className="st-detail-tax">IVA incluido · Envío gratis en compras mayores a $999.00 MXN</span>
            </div>
          </div>

          {/* Selector de Tallas si es prenda de ropa */}
          {prod.tallas && prod.tallas.length > 0 && (
            <div className="st-sizes-box">
              <div className="st-sizes-head">
                <span className="st-sizes-label">
                  Talla seleccionada: <strong>{tallaSeleccionada}</strong>
                </span>
                <span className="st-sizes-guide">Corte unisex</span>
              </div>
              <div className="st-sizes-selector">
                {prod.tallas.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`st-size-btn ${tallaSeleccionada === t ? "is-selected" : ""}`}
                    onClick={() => setTallaSeleccionada(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="st-detail-divider" />

          {/* Descripción del Producto */}
          <div className="st-detail-desc-box">
            <h3 className="st-detail-subhead">Descripción del producto</h3>
            <p className="st-detail-desc">{prod.descripcion || "Producto oficial de importación directa."}</p>
          </div>

          {/* Especificaciones Técnicas */}
          {prod.especificaciones && prod.especificaciones.length > 0 && (
            <div className="st-detail-specs-box">
              <h3 className="st-detail-subhead">Especificaciones &amp; Materiales</h3>
              <ul className="st-specs-list">
                {prod.especificaciones.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="st-detail-divider" />

          <div className="st-detail-purchase-box">
            <div className="st-stock-status">
              <span className={`st-stock-indicator ${agotado ? "out" : prod.stock <= prod.stockMinimo ? "low" : "ok"}`} />
              <span className="st-stock-label">
                {agotado
                  ? "Producto temporalmente agotado"
                  : prod.stock <= prod.stockMinimo
                    ? `¡Últimas ${prod.stock} piezas disponibles!`
                    : `Disponible en almacén (${prod.stock} piezas)`}
              </span>
            </div>

            {!agotado && (
              <>
                <div className="st-qty-row">
                  <span className="st-qty-label">Cantidad:</span>
                  <div className="st-qty">
                    <button
                      type="button"
                      onClick={() => setCantidad((c) => Math.max(1, c - 1))}
                      aria-label="Restar una unidad"
                    >−</button>
                    <span>{cantidad}</span>
                    <button
                      type="button"
                      onClick={() => setCantidad((c) => Math.min(prod.stock, c + 1))}
                      disabled={cantidad >= prod.stock}
                      aria-label="Sumar una unidad"
                    >+</button>
                  </div>
                </div>

                <div className="st-detail-actions">
                  <button type="button" className="st-btn-cart" onClick={() => agregar(false)}>
                    Agregar al carrito
                  </button>
                  <button type="button" className="st-btn-buy" onClick={() => agregar(true)}>
                    Comprar ahora
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <div className="st-related-wrap">
          <div className="st-related-head">
            <h2 className="st-related-title">Más prendas y artículos relacionados</h2>
            <Link to={`${STORE_BASE}?seccion=${prod.categoria}`} className="st-related-link">
              Ver sección completa &rarr;
            </Link>
          </div>
          <div className="st-grid">
            {relacionados.map((p) => (
              <ProductCard
                key={p.id}
                prod={p}
                onAdded={(x) => showToast(`"${x.nombre}" añadido al carrito`)}
              />
            ))}
          </div>
        </div>
      )}

      {toast && <div className="st-toast">{toast}</div>}
    </section>
  );
}
