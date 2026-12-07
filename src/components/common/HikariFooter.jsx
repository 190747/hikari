import { Link } from "react-router-dom";
import logoNegativoImg from "../../assets/negativo.png";
import { STORE_BASE } from "../store/storeConfig";
import { ACADEMY_BASE } from "../academy/academyConfig";
import "./HikariFooter.css";

export default function HikariFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hk-footer" aria-label="Pie de página HIKARI">
      <div className="hk-footer-inner">
        <div className="hk-footer-grid">
          {/* Columna 1: Identidad y Ecosistema HIKARI */}
          <div className="hk-footer-brand-col">
            <Link to="/" className="hk-footer-brand-link" aria-label="Ir al inicio de HIKARI">
              <img src={logoNegativoImg} alt="HIKARI Logo" className="hk-footer-logo" />
              <span className="hk-footer-brand-text">
                HIKARI <small>光</small>
              </span>
            </Link>

            <p className="hk-footer-desc">
              Tu portal oficial de cultura coreana y japonesa: Tienda oficial con importaciones directas de K-Pop &amp; Anime, Academia interactiva de idiomas y comunidad.
            </p>

            <div className="hk-footer-hanko">
              <span className="hk-footer-hanko-seal">光</span>
              <span>ヒカリ · 히카리 · SMART ECOSYSTEM</span>
            </div>

            {/* Redes Sociales Oficiales */}
            <div className="hk-footer-social-section">
              <span className="hk-footer-social-label">Síguenos en redes sociales:</span>
              <div className="hk-footer-social-row">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hk-social-btn fb"
                  title="Síguenos en Facebook"
                  aria-label="Facebook de HIKARI"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hk-social-btn ig"
                  title="Síguenos en Instagram"
                  aria-label="Instagram de HIKARI"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hk-social-btn tt"
                  title="Síguenos en TikTok"
                  aria-label="TikTok de HIKARI"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.54c0 2.21-.8 4.39-2.32 5.99-1.52 1.6-3.65 2.51-5.88 2.51-2.23 0-4.36-.91-5.88-2.51-1.52-1.6-2.32-3.78-2.32-5.99 0-2.21.8-4.39 2.32-5.99 1.52-1.6 3.65-2.51 5.88-2.51.34 0 .68.02 1.02.07v4.11c-.34-.1-.69-.15-1.04-.15-1.17 0-2.29.47-3.12 1.3-.83.83-1.3 1.95-1.3 3.12 0 1.17.47 2.29 1.3 3.12.83.83 1.95 1.3 3.12 1.3 1.17 0 2.29-.47 3.12-1.3.83-.83 1.3-1.95 1.3-3.12V.02z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2: Tienda HIKARI SHOP */}
          <div className="hk-footer-col">
            <h3 className="hk-footer-col-title">HIKARI Store</h3>
            <ul className="hk-footer-nav-list">
              <li>
                <Link to={STORE_BASE} className="hk-footer-link">Catálogo Completo</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}?seccion=ropa`} className="hk-footer-link">Ropa &amp; Streetwear</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}?seccion=k-pop`} className="hk-footer-link">K-Pop &amp; Álbumes</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}?seccion=anime-manga`} className="hk-footer-link">Anime &amp; Figuras</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}?seccion=dulces`} className="hk-footer-link">Dulces &amp; Snacks</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}?seccion=accesorios`} className="hk-footer-link">Accesorios &amp; Regalos</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}/carrito`} className="hk-footer-link">Carrito de Compras</Link>
              </li>
              <li>
                <Link to="/noticias" className="hk-footer-link">Noticias &amp; Idols Feed</Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Academia de Idiomas */}
          <div className="hk-footer-col">
            <h3 className="hk-footer-col-title">HIKARI Academy</h3>
            <ul className="hk-footer-nav-list">
              <li>
                <Link to={`${ACADEMY_BASE}/coreano`} className="hk-footer-link">Curso de Coreano</Link>
              </li>
              <li>
                <Link to={`${ACADEMY_BASE}/japones`} className="hk-footer-link">Curso de Japonés</Link>
              </li>
              <li>
                <Link to={`${ACADEMY_BASE}/musica`} className="hk-footer-link">Music Learning</Link>
              </li>
              <li>
                <Link to={`${ACADEMY_BASE}/progreso`} className="hk-footer-link">Mi Progreso de Estudio</Link>
              </li>
              <li>
                <Link to="/" className="hk-footer-link">Portal Principal</Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Cuenta & Atención al Cliente */}
          <div className="hk-footer-col">
            <h3 className="hk-footer-col-title">Mi Cuenta &amp; Ayuda</h3>
            <ul className="hk-footer-nav-list">
              <li>
                <Link to="/perfil" className="hk-footer-link">Mi Perfil de Cliente</Link>
              </li>
              <li>
                <Link to={`${STORE_BASE}/mis-pedidos`} className="hk-footer-link">Mis Pedidos &amp; Tickets</Link>
              </li>
            </ul>

            <div className="hk-footer-support-box">
              <span><strong>Envíos Nacionales:</strong> Cobertura a todo México con seguimiento en tiempo real.</span>
              <span><strong>Atención al Cliente:</strong></span>
              <span style={{ color: "#cbd5e1" }}>admon.y.sistemas.md@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Barra Inferior: Copyright */}
        <div className="hk-footer-bottom">
          <div className="hk-footer-copy">
            <span>© {currentYear} HIKARI 光 · Todos los derechos reservados.</span>
            <span>•</span>
            <span style={{ color: "#94a3b8" }}>Plataforma Oficial K-Pop, Anime &amp; Ecosistema Cultural</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

