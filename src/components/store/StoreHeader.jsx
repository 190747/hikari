import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { STORE_BASE, STORE_NAV_LINKS } from "./storeConfig";
import { ACADEMY_BASE, ACADEMY_NAV_LINKS } from "../academy/academyConfig";
import logoImg from "../../assets/logoh.png";
import "./StoreHeader.css";

export default function StoreHeader() {
  const { currentUser, userProfile, cerrarSesion } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userInitial = userProfile?.nombre
    ? userProfile.nombre.charAt(0).toUpperCase()
    : currentUser?.email
    ? currentUser.email.charAt(0).toUpperCase()
    : "H";

  const userFirstName = userProfile?.nombre
    ? userProfile.nombre.split(" ")[0]
    : currentUser?.email
    ? currentUser.email.split("@")[0]
    : "Cuenta";

  // Cerrar menú móvil al cambiar de ruta o presionar Escape
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  // Detección exacta de la pestaña activa (incluyendo parámetros ?seccion=)
  const activeSection = searchParams.get("seccion") || searchParams.get("cat") || "";
  const pathname = location.pathname;

  const isStoreNavActive = (link) => {
    if (link.section) {
      return (
        activeSection === link.section ||
        pathname === `${STORE_BASE}/${link.section}`
      );
    }
    // Enlace "Catálogo" (/tienda): activo solo cuando estamos en /tienda sin sección específica
    if (link.to === STORE_BASE) {
      return (pathname === STORE_BASE || pathname === `${STORE_BASE}/`) && !activeSection;
    }
    return pathname.startsWith(link.to);
  };

  const isNewsActive = pathname.startsWith("/noticias");
  const isStoreOrNews = pathname.startsWith(STORE_BASE) || isNewsActive;
  const visibleStoreLinks = STORE_NAV_LINKS.filter(
    (l) => !l.cart && l.to !== "/noticias" && l.to !== `${STORE_BASE}/mis-pedidos`
  );

  return (
    <header className="st-header">
      <div className="st-header-inner">
        {/* Izquierda: Botón Hamburguesa (Móvil/Tablet) + Marca */}
        <div className="st-header-left">
          <button
            type="button"
            className="st-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menú de navegación"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>

          <Link to="/" className="st-brand" aria-label="HIKARI Inicio">
            <img src={logoImg} alt="HIKARI" />
          </Link>
        </div>

        {/* Centro: Secciones de Tienda e Inicio */}
        <nav className="st-nav" aria-label="Navegación de tienda">
          <Link to="/" className="st-nav-link">
            Inicio
          </Link>
          {visibleStoreLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`st-nav-link ${isStoreNavActive(l) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Derecha: Carrito & Usuario / Ingresar */}
        <div className="st-header-actions">
          <Link to={`${STORE_BASE}/carrito`} className="st-cart-btn" aria-label={`Carrito con ${count} artículos`}>
            <svg className="st-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="st-cart-label">Carrito</span>
            {count > 0 && <span className="st-cart-badge">{count}</span>}
          </Link>

          {!currentUser ? (
            <Link to="/" className="st-login-btn">
              <span>Ingresar</span>
            </Link>
          ) : (
            <div className="st-dropdown">
              <button type="button" className="st-user-btn" aria-haspopup="true">
                <span className="st-user-avatar">{userInitial}</span>
                <span className="st-user-name-text">{userFirstName}</span>
                <span className="st-user-caret" style={{ fontSize: "0.7rem" }}>▾</span>
              </button>
              <div className="st-dropdown-menu st-dropdown-menu-right">
                <div className="st-dropdown-menu-inner">
                  <Link to="/perfil" className="st-dropdown-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span>Mi Perfil / Cuenta</span>
                  </Link>
                  <Link to={`${ACADEMY_BASE}/progreso`} className="st-dropdown-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                    <span>Mi Progreso (Academia)</span>
                  </Link>
                  <Link to={`${STORE_BASE}/mis-pedidos`} className="st-dropdown-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                    <span>Mis Pedidos</span>
                  </Link>
                  <button
                    type="button"
                    className="st-dropdown-item st-logout-btn"
                    onClick={async () => {
                      try {
                        await cerrarSesion();
                        navigate("/");
                      } catch (err) {
                        console.error("Error al cerrar sesión:", err);
                      }
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sub-barra Horizontal Rápida de Categorías en Móvil y Tablet */}
      {isStoreOrNews && (
        <nav className="st-mobile-quick-strip" aria-label="Acceso rápido a secciones">
          <Link to="/" className="st-quick-pill">
            Inicio
          </Link>
          {visibleStoreLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`st-quick-pill ${isStoreNavActive(l) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}

      {/* Backdrop + Menú Drawer Desplegable en Móvil y Tablet */}
      {mobileMenuOpen && (
        <>
          <div
            className="st-mobile-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="st-mobile-menu" role="dialog" aria-label="Menú de tienda">
            <div className="st-mobile-menu-inner">
              {currentUser ? (
                <div className="st-mobile-user-card">
                  <span className="st-user-avatar">{userInitial}</span>
                  <div>
                    <strong>{userFirstName}</strong>
                    <small>{currentUser.email}</small>
                  </div>
                </div>
              ) : (
                <Link to="/" className="st-mobile-login-banner" onClick={() => setMobileMenuOpen(false)}>
                  Iniciar Sesión / Registrarse
                </Link>
              )}

              <span className="st-mobile-section-label">Categorías de Tienda</span>
              {visibleStoreLinks.map((l) => {
                const active = isStoreNavActive(l);
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`st-mobile-link ${active ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="st-mobile-link-left">{l.label}</span>
                    {active && <span className="st-mobile-active-dot" />}
                  </Link>
                );
              })}

              <div className="st-mobile-divider" />
              <span className="st-mobile-section-label">HIKARI Academy</span>
              {ACADEMY_NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="st-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="st-mobile-link-left">{l.label}</span>
                </Link>
              ))}

              {currentUser && (
                <>
                  <div className="st-mobile-divider" />
                  <span className="st-mobile-section-label">Mi Cuenta</span>
                  <Link to="/perfil" className="st-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                    <span className="st-mobile-link-left">Mi Perfil de Cliente</span>
                  </Link>
                  <Link to={`${STORE_BASE}/mis-pedidos`} className="st-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                    <span className="st-mobile-link-left">Mis Pedidos</span>
                  </Link>
                </>
              )}

              <div className="st-mobile-divider" />
              <Link to="/" className="st-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                <span className="st-mobile-link-left">Volver a Inicio HIKARI</span>
              </Link>

              {currentUser && (
                <button
                  type="button"
                  className="st-mobile-link st-mobile-logout"
                  onClick={async () => {
                    setMobileMenuOpen(false);
                    await cerrarSesion();
                    navigate("/");
                  }}
                >
                  <span className="st-mobile-link-left">🚪 Cerrar Sesión</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
