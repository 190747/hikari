import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { EcosystemService } from "../../services/hikariEcosystemService";
import { STORE_BASE, fmtPrice } from "./storeConfig";
import "./MyOrders.css";

export default function MyOrdersPage() {
  const { currentUser } = useAuth();
  const { addItem } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  // Permite abrir/cerrar el detalle interactivo al hacer click en el pedido
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [reorderNotice, setReorderNotice] = useState("");

  if (!currentUser) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  const pedidos = EcosystemService.getPedidosPorUsuario(currentUser.uid);

  const toggleExpand = (orderId) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
  };

  const handleReorder = (pedido, e) => {
    e.stopPropagation();
    if (pedido.items && pedido.items.length > 0) {
      pedido.items.forEach((it) => {
        addItem({
          id: it.id,
          nombre: it.nombre,
          precio: it.precio,
          imagen: it.imagen,
          stock: 99
        }, it.cantidad || 1);
      });
      setReorderNotice(`¡Agregamos los artículos del pedido #${pedido.id} a tu carrito!`);
      setTimeout(() => setReorderNotice(""), 4000);
      navigate(`${STORE_BASE}/carrito`);
    }
  };

  return (
    <div className="ml-orders-container">
      <div className="ml-orders-header">
        <h1 className="ml-orders-title">
          Mis pedidos <small>注文履歴</small>
        </h1>
        <span className="ml-orders-count">
          {pedidos.length} {pedidos.length === 1 ? "compra registrada" : "compras registradas"}
        </span>
      </div>

      {reorderNotice && (
        <div style={{
          background: "#ecfdf5",
          border: "1px solid #10b981",
          color: "#065f46",
          padding: "0.85rem 1.2rem",
          borderRadius: "8px",
          marginBottom: "1.5rem",
          fontSize: "0.9rem",
          fontWeight: 600
        }}>
          {reorderNotice}
        </div>
      )}

      {pedidos.length === 0 ? (
        <div className="ml-empty-state">
          <div className="ml-empty-icon">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <h2 className="ml-empty-title">Aún no tienes compras realizadas</h2>
          <p className="ml-empty-desc">
            Cuando completes una orden en la tienda oficial HIKARI, aquí podrás consultar el seguimiento en tiempo real, ver lo que compraste y descargar tus tickets oficiales.
          </p>
          <Link to={STORE_BASE} className="ml-btn-ticket" style={{ display: "inline-flex", width: "auto" }}>
            Explorar catálogo oficial
          </Link>
        </div>
      ) : (
        <ul className="ml-orders-list">
          {pedidos.map((p) => {
            const isExpanded = expandedOrderId === p.id;
            const itemsList = p.items && p.items.length > 0 ? p.items : [];

            return (
              <li key={p.id} className={`ml-order-card ${isExpanded ? "is-expanded" : ""}`}>
                {/* 1. Cabecera estilo Mercado Libre (Fecha, Folio, Total) */}
                <div className="ml-order-card-header">
                  <div className="ml-order-header-left">
                    <span className="ml-order-date">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      {p.fecha}
                    </span>
                    <span className="ml-order-folio">#{p.id}</span>
                  </div>
                  <div className="ml-order-header-right">
                    <span style={{ fontSize: "0.8rem", color: "#64748b" }}>Total:</span>
                    <span className="ml-order-total-head">{fmtPrice(p.total)}</span>
                  </div>
                </div>

                {/* 2. Barra de Estado de Entrega estilo Mercado Libre */}
                <div className="ml-order-shipping-status">
                  <div className="ml-shipping-text">
                    <span className="ml-shipping-dot"></span>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="3" width="15" height="13"></rect>
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                      <circle cx="5.5" cy="18.5" r="2.5"></circle>
                      <circle cx="18.5" cy="18.5" r="2.5"></circle>
                    </svg>
                    <span>
                      {p.envio === "entregado" ? "Entregado en tu domicilio" : "Preparando en almacén oficial HIKARI"}
                    </span>
                  </div>
                  <span className="ml-payment-badge-status">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Pago Aprobado
                  </span>
                </div>

                {/* 3. Cuerpo de la tarjeta: Click para ver lo que compraste */}
                <div
                  className="ml-order-card-body"
                  onClick={() => toggleExpand(p.id)}
                  title="Haz clic para ver el detalle de lo que compraste"
                >
                  <div className="ml-order-items-preview">
                    {itemsList.length > 0 ? (
                      itemsList.map((item, idx) => (
                        <div key={item.id || idx} className="ml-item-row">
                          {item.imagen ? (
                            <img src={item.imagen} alt={item.nombre} className="ml-item-thumb" />
                          ) : (
                            <div className="ml-item-thumb-fallback">
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                              </svg>
                            </div>
                          )}
                          <div className="ml-item-details">
                            <span className="ml-item-title">{item.nombre}</span>
                            <div className="ml-item-sub">
                              <span>Cantidad: <strong>{item.cantidad || 1}</strong></span>
                              <span>•</span>
                              <span>Precio unitario: <strong>{fmtPrice(item.precio)}</strong></span>
                              {item.cantidad > 1 && (
                                <>
                                  <span>•</span>
                                  <span>Subtotal: <strong>{fmtPrice(item.precio * item.cantidad)}</strong></span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="ml-item-row">
                        <div className="ml-item-thumb-fallback">🛍️</div>
                        <div className="ml-item-details">
                          <span className="ml-item-title">{p.articulos || "Productos de la orden"}</span>
                          <div className="ml-item-sub">
                            <span>Total de compra: <strong>{fmtPrice(p.total)}</strong></span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Acciones principales del pedido */}
                  <div className="ml-order-card-actions" onClick={(e) => e.stopPropagation()}>
                    <Link to={`${STORE_BASE}/pedido/${p.id}`} className="ml-btn-ticket">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                      Ver Ticket Oficial
                    </Link>

                    <button
                      type="button"
                      className="ml-btn-expand"
                      onClick={() => toggleExpand(p.id)}
                    >
                      {isExpanded ? "Ocultar detalle" : "Ver lo que compraste"}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>

                    <button
                      type="button"
                      className="ml-btn-reorder"
                      onClick={(e) => handleReorder(p, e)}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 4 1 10 7 10"></polyline>
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                      </svg>
                      Volver a comprar
                    </button>
                  </div>
                </div>

                {/* 4. Panel desplegable con TODO el detalle de lo que compraste */}
                {isExpanded && (
                  <div className="ml-order-expanded-details">
                    <div className="ml-expanded-header">
                      <span className="ml-expanded-header-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="16" x2="12" y2="12"></line>
                          <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        Detalle completo de la compra #{p.id}
                      </span>
                    </div>

                    <div className="ml-expanded-grid">
                      {/* Información de Envío */}
                      <div className="ml-expanded-box">
                        <span className="ml-expanded-box-title">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                          </svg>
                          Dirección de Envío
                        </span>
                        <div className="ml-expanded-box-val">
                          <strong>{p.direccion?.nombre || p.cliente}</strong><br />
                          {p.direccion?.calle || "Dirección registrada de cuenta"}<br />
                          {p.direccion?.colonia ? `Col. ${p.direccion.colonia}, ` : ""}
                          {p.direccion?.ciudad || "Ciudad de México"}, {p.direccion?.estado || ""}<br />
                          C.P. {p.direccion?.cp || "58880"} • Tel: {p.direccion?.telefono || "7208001760"}
                        </div>
                      </div>

                      {/* Método de Pago */}
                      <div className="ml-expanded-box">
                        <span className="ml-expanded-box-title">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                            <line x1="1" y1="10" x2="23" y2="10"></line>
                          </svg>
                          Método de Pago
                        </span>
                        <div className="ml-expanded-box-val">
                          <strong>{p.metodoPago || "Tarjeta Débito/Crédito"}</strong><br />
                          Estado: <span style={{ color: "#16a34a", fontWeight: 700 }}>Aprobado y Verificado</span><br />
                          Titular: {p.cliente}<br />
                          Correo: {p.correo}
                        </div>
                      </div>
                    </div>

                    {/* Resumen de costos */}
                    <div className="ml-expanded-box" style={{ background: "#ffffff" }}>
                      <span className="ml-expanded-box-title">Resumen de costos</span>
                      <div className="ml-expanded-summary-row">
                        <span>Subtotal de productos:</span>
                        <span>{fmtPrice(p.subtotal || p.total)}</span>
                      </div>
                      <div className="ml-expanded-summary-row">
                        <span>Envío asegurado nacional:</span>
                        <span style={{ color: p.envioCosto > 0 ? "#0f172a" : "#16a34a", fontWeight: 700 }}>
                          {p.envioCosto > 0 ? fmtPrice(p.envioCosto) : "Gratis"}
                        </span>
                      </div>
                      <div className="ml-expanded-summary-row total">
                        <span>Total abonado:</span>
                        <span>{fmtPrice(p.total)}</span>
                      </div>
                    </div>

                    {/* Botones de acción dentro del detalle */}
                    <div className="ml-expanded-actions-row">
                      <Link to={`${STORE_BASE}/pedido/${p.id}`} className="ml-btn-ticket" style={{ padding: "0.55rem 1.1rem" }}>
                        Abrir e Imprimir Ticket Oficial
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
