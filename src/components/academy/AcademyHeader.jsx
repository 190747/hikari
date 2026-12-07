import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logoImg from "../../assets/logoh.png";
import { ACADEMY_BASE } from "./academyConfig";
import "./AcademyHeader.css";

/**
 * Barra superior formal y responsiva exclusiva de HIKARI Academy.
 * Solo contiene rutas de la academia y el botón Inicio que regresa al index ("/").
 */
export default function AcademyHeader() {
  const { currentUser, userProfile } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const initial = userProfile?.nombre
    ? userProfile.nombre.charAt(0).toUpperCase()
    : currentUser?.email
    ? currentUser.email.charAt(0).toUpperCase()
    : "H";

  const firstName = userProfile?.nombre
    ? userProfile.nombre.split(" ")[0]
    : currentUser?.email
    ? currentUser.email.split("@")[0]
    : "Estudiante";

  // Cerrar menú móvil al cambiar de ruta o presionar Escape
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  const academyLinks = [
    { to: ACADEMY_BASE, label: "Academia", icon: "🌸", end: true },
    { to: `${ACADEMY_BASE}/coreano`, label: "Coreano", icon: "🇰🇷" },
    { to: `${ACADEMY_BASE}/japones`, label: "Japonés", icon: "🇯🇵" },
    { to: `${ACADEMY_BASE}/musica`, label: "Music Learning", icon: "🎧" },
    { to: `${ACADEMY_BASE}/progreso`, label: "Mi Progreso", icon: "📊" }
  ];

  const isLinkActive = (link) => {
    if (link.end) {
      return location.pathname === link.to || location.pathname === `${link.to}/`;
    }
    if (link.to === `${ACADEMY_BASE}/musica`) {
      return location.pathname.includes("/musica");
    }
    return location.pathname.startsWith(link.to) && !location.pathname.includes("/musica");
  };

  return (
    <header className="ach-header">
      <div className="ach-header-inner">
        {/* Izquierda: Botón Hamburguesa (Móvil/Tablet) + Logo */}
        <div className="ach-left">
          <button
            type="button"
            className="ach-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menú de la academia"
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

          <Link to={ACADEMY_BASE} className="ach-brand" aria-label="HIKARI Academy">
            <img src={logoImg} alt="HIKARI" />
            <span className="ach-brand-label">
              <span className="ach-brand-tag">Academy</span>
            </span>
          </Link>
        </div>

        {/* Centro: Navegación Formal Exclusiva de Academia */}
        <nav className="ach-nav" aria-label="Navegación de la academia">
          {academyLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={() => `ach-nav-link ${isLinkActive(l) ? "active" : ""}`}
            >
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Derecha: Solo el botón de Inicio (lleva al index "/") + Avatar */}
        <div className="ach-right">
          <Link to="/" className="ach-home-btn" aria-label="Ir al inicio principal de HIKARI">
            <span>Inicio</span>
          </Link>

          <Link
            to="/perfil"
            className="ach-avatar-btn"
            title={`Mi Perfil (${firstName})`}
            aria-label={`Mi Perfil (${firstName})`}
          >
            {initial}
          </Link>
        </div>
      </div>

      {/* Sub-barra Horizontal Táctil en Móvil y Tablet */}
      <nav className="ach-mobile-quick-strip" aria-label="Acceso rápido en academia">
        {academyLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`ach-quick-pill ${isLinkActive(l) ? "active" : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Menú Hamburguesa Móvil / Tablet */}
      {mobileMenuOpen && (
        <>
          <div
            className="ach-mobile-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="ach-mobile-menu" role="dialog" aria-label="Menú de academia">
            <div className="ach-mobile-menu-inner">
              <Link
                to="/perfil"
                className="ach-mobile-user-card"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="ach-avatar-btn">{initial}</span>
                <div>
                  <strong>{firstName}</strong>
                  <small>{currentUser?.email || "Estudiante HIKARI"}</small>
                </div>
              </Link>

              <span className="ach-mobile-section-label">HIKARI Academy</span>
              {academyLinks.map((l) => {
                const active = isLinkActive(l);
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`ach-mobile-link ${active ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="ach-mobile-link-left">
                      <span>{l.icon}</span>
                      <span>{l.label}</span>
                    </span>
                    {active && <span className="ach-mobile-active-dot" />}
                  </Link>
                );
              })}

              <div className="ach-mobile-divider" />
              <Link
                to="/"
                className="ach-mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="ach-mobile-link-left">
                  <span>⛩️</span>
                  <span>Inicio</span>
                </span>
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
