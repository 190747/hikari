import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, createTimeline, stagger } from "animejs";
import { useNavigate, Link } from "react-router-dom";
import { EcosystemService } from "../services/hikariEcosystemService";
import { ACADEMY_BASE, ACADEMY_NAV_LINKS } from "./academy/academyConfig";
import { STORE_BASE, STORE_NAV_LINKS } from "./store/storeConfig";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import AcademyCalligraphy from "./AcademyCalligraphy";
import logoImg from "../assets/logoh.png";
import heroImg from "../assets/BIENVENIDO.png";
import bannerBbImg from "../assets/bb.jpeg";
import videoPc from "../assets/BANNER PC.mp4";
import videoMovil from "../assets/BANNER MOVIL.mp4";
import HikariFooter from "./common/HikariFooter";
import StoreNewArrivalsBanner from "./store/StoreNewArrivalsBanner";
import "./Landing.css";

gsap.registerPlugin(ScrollTrigger);

const fmtPrice = (n) => `$${Number(n).toFixed(2)}`;

export default function Landing({ onLogin, onProfile, onSwitchToAdmin }) {
  const root = useRef(null);
  const navigate = useNavigate();
  const { currentUser, userProfile, cerrarSesion } = useAuth();
  const { count: cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cerrar menú móvil con Escape y bloquear scroll cuando está abierto
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const userInitial = userProfile?.nombre
    ? userProfile.nombre.charAt(0).toUpperCase()
    : currentUser?.email
    ? currentUser.email.charAt(0).toUpperCase()
    : "H";

  const userFirstName = userProfile?.nombre
    ? userProfile.nombre.split(" ")[0]
    : currentUser?.email
    ? currentUser.email.split("@")[0]
    : "Mi Cuenta";

  // Contenido real del ecosistema (mismo origen que el panel de administración)
  const data = useMemo(() => {
    const productos = EcosystemService.getProductos();
    const cursos = EcosystemService.getCursos().filter((c) => c.estado === "publicado");
    return {
      productos,
      destacados: productos.filter((p) => p.destacado).slice(0, 4),
      cursos,
      actividades: EcosystemService.getActividadesCanciones().filter((a) => a.activo),
      articulos: EcosystemService.getArticulos().filter((a) => a.estado === "publicado").slice(0, 3),
      artistas: EcosystemService.getArtistas().filter((a) => a.activo),
      animes: EcosystemService.getAnimes(),
      alumnos: cursos.reduce((s, c) => s + (c.alumnosActivos || 0), 0),
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ---- HERO: Anime.js timeline ----
      const tl = createTimeline({ defaults: { ease: "outExpo", duration: 1100 } });
      tl.add(".lp-sun", { scale: [0, 1], opacity: [0, 1], duration: 1600 }, 0)
        .add(".lp-hero-title .lp-line span", { translateY: ["110%", "0%"], delay: stagger(120) }, 250)
        .add(".lp-hero-kicker, .lp-hero-text, .lp-hero-actions", { opacity: [0, 1], translateY: [24, 0], delay: stagger(110) }, 700)
        .add(".lp-hero-art", { opacity: [0, 1], translateX: [60, 0], rotate: [3, 0] }, 400)
        .add(".lp-vertical", { opacity: [0, 1], translateY: [-30, 0] }, 900);

      animate(".lp-hero-art img", { translateY: [-8, 8], duration: 3800, alternate: true, loop: true, ease: "inOutSine" });
      animate(".lp-chip", { translateY: [-6, 6], duration: 2600, alternate: true, loop: true, delay: stagger(400), ease: "inOutSine" });

      // ---- Navbar ----
      ScrollTrigger.create({ start: 40, end: 99999, toggleClass: { targets: ".lp-nav", className: "is-scrolled" } });

      // ---- Parallax sol ----
      gsap.to(".lp-sun", {
        yPercent: 18, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".lp-hero", start: "top top", end: "bottom top", scrub: true },
      });

      // ---- Marquee ----
      gsap.to(".lp-marquee-track", { xPercent: -50, ease: "none", duration: 28, repeat: -1 });

      // ---- Reveals ----
      gsap.utils.toArray(".lp-reveal").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      [".lp-products-grid", ".lp-courses", ".lp-news", ".lp-pills"].forEach((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        gsap.from(el.children, {
          y: 24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });

      // ---- Contadores (Anime.js disparado por ScrollTrigger) ----
      ScrollTrigger.create({
        trigger: ".lp-stats", start: "top 85%", once: true,
        onEnter: () => {
          document.querySelectorAll(".lp-count").forEach((el) => {
            const obj = { v: 0 };
            animate(obj, {
              v: Number(el.dataset.to), duration: 2000, ease: "outExpo",
              onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("es-MX"); },
            });
          });
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Academia: si no hay sesión, abre el Login/Registro y recuerda a dónde iba
  const goAcademy = (targetPath = ACADEMY_BASE) => (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (!currentUser) {
      navigate("/", { state: { from: targetPath } });
      onLogin?.();
    } else {
      navigate(targetPath);
    }
  };

  return (
    <div className="lp" ref={root}>
      {/* NAV */}
      <header className="lp-nav">
        <a href="#inicio" className="lp-brand" onClick={go("inicio")}>
          <img src={logoImg} alt="HIKARI" />
          <span>HIKARI <small>光</small></span>
        </a>

        <nav className="lp-links" aria-label="Navegación principal">
          {/* TIENDA DROPDOWN */}
          <div className="lp-dropdown">
            <Link to={STORE_BASE} aria-haspopup="true" className="lp-nav-trigger">
              <span>Tienda</span>
              <svg className="lp-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="lp-dropdown-menu">
              <div className="lp-dropdown-card">
                {STORE_NAV_LINKS.map((l) => (
                  <Link key={l.to} to={l.to}>
                    <span>{l.label}</span>
                    {l.cart && cartCount > 0 && <span className="lp-nav-badge">{cartCount}</span>}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ACADEMIA DROPDOWN */}
          <div className="lp-dropdown">
            <Link to={ACADEMY_BASE} onClick={goAcademy(ACADEMY_BASE)} aria-haspopup="true" id="lp-nav-academy" className="lp-nav-trigger">
              <span>Academia</span>
              <svg className="lp-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="lp-dropdown-menu lp-academy-dropdown">
              <div className="lp-dropdown-card">
                {ACADEMY_NAV_LINKS.map((l) => (
                  <Link key={l.to} to={l.to} onClick={goAcademy(l.to)}>
                    <span className="lp-dropdown-item-title">{l.label}</span>
                    {l.desc && <small className="lp-dropdown-item-desc">{l.desc}</small>}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/noticias" className="lp-nav-link-news">
            <span>Idols News</span>
          </Link>
          <a href="#cultura" onClick={go("cultura")}>Cultura</a>
        </nav>

        {/* ACCIONES DERECHA (USUARIO / LOGIN + HAMBURGUESA MÓVIL) */}
        <div className="lp-nav-right">
          {!currentUser ? (
            <button className="lp-btn lp-btn-dark lp-nav-login-btn" onClick={onLogin} id="lp-nav-login">
              Ingresar
            </button>
          ) : (
            <div className="lp-dropdown lp-user-dropdown">
              <button type="button" className="lp-btn-user" id="lp-nav-user" aria-haspopup="true">
                <span className="lp-user-avatar">{userInitial}</span>
                <span className="lp-user-name">{userFirstName}</span>
                <svg className="lp-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="lp-dropdown-menu lp-dropdown-menu-right">
                <div className="lp-dropdown-card">
                  <Link to="/perfil" className="lp-dropdown-action">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span>Mi Perfil</span>
                  </Link>
                  <Link to={`${ACADEMY_BASE}/progreso`} className="lp-dropdown-action">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                    <span>Mi Progreso</span>
                  </Link>
                  <Link to={`${STORE_BASE}/mis-pedidos`} className="lp-dropdown-action">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                    <span>Mis Pedidos</span>
                  </Link>
                  {userProfile?.rol === "superadmin" && onSwitchToAdmin && (
                    <button type="button" className="lp-dropdown-action" onClick={onSwitchToAdmin}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                      <span>Panel SuperAdmin</span>
                    </button>
                  )}
                  <div className="lp-dropdown-divider" />
                  <button
                    type="button"
                    className="lp-dropdown-action lp-dropdown-logout"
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

          {/* BOTÓN HAMBURGUESA MÓVIL */}
          <button
            type="button"
            className={`lp-hamburger-btn ${mobileMenuOpen ? "is-open" : ""}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
            aria-expanded={mobileMenuOpen}
            aria-controls="lp-mobile-drawer"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* BACKDROP Y MENÚ HAMBURGUESA MÓVIL */}
      {mobileMenuOpen && (
        <div
          className="lp-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        id="lp-mobile-drawer"
        className={`lp-mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
        aria-label="Menú móvil"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="lp-mobile-drawer-inner">
          <div className="lp-mobile-section">
            <span className="lp-mobile-kicker">Tienda Oficial</span>
            <div className="lp-mobile-list">
              {STORE_NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="lp-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{l.label}</span>
                  {l.cart && cartCount > 0 && <span className="lp-nav-badge">{cartCount}</span>}
                </Link>
              ))}
            </div>
          </div>

          <div className="lp-mobile-section">
            <span className="lp-mobile-kicker">HIKARI Academy</span>
            <div className="lp-mobile-list">
              {ACADEMY_NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="lp-mobile-link"
                  onClick={goAcademy(l.to)}
                >
                  <span>{l.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lp-mobile-section">
            <span className="lp-mobile-kicker">Comunidad y Cultura</span>
            <div className="lp-mobile-list">
              <Link
                to="/noticias"
                className="lp-mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Idols News</span>
              </Link>
              <a href="#cultura" className="lp-mobile-link" onClick={go("cultura")}>
                <span>Cultura</span>
              </a>
            </div>
          </div>

          <div className="lp-mobile-section lp-mobile-account-box">
            {!currentUser ? (
              <button
                type="button"
                className="lp-btn lp-btn-red lp-mobile-full-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogin?.();
                }}
              >
                Ingresar a HIKARI
              </button>
            ) : (
              <div className="lp-mobile-list">
                <span className="lp-mobile-kicker">Cuenta · {userFirstName}</span>
                <Link to="/perfil" className="lp-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <span>Mi Perfil</span>
                </Link>
                <Link to={`${ACADEMY_BASE}/progreso`} className="lp-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <span>Mi Progreso</span>
                </Link>
                <Link to={`${STORE_BASE}/mis-pedidos`} className="lp-mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <span>Mis Pedidos</span>
                </Link>
                {userProfile?.rol === "superadmin" && onSwitchToAdmin && (
                  <button
                    type="button"
                    className="lp-mobile-link lp-mobile-action-btn"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSwitchToAdmin();
                    }}
                  >
                    <span>Panel SuperAdmin</span>
                  </button>
                )}
                <button
                  type="button"
                  className="lp-mobile-link lp-mobile-action-btn lp-mobile-logout-btn"
                  onClick={async () => {
                    setMobileMenuOpen(false);
                    try {
                      await cerrarSesion();
                      navigate("/");
                    } catch (err) {
                      console.error("Error al cerrar sesión:", err);
                    }
                  }}
                >
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main>
        {/* HERO */}
        <section className="lp-hero" id="inicio">
          <div className="lp-sun" aria-hidden="true" />
          <div className="lp-vertical" aria-hidden="true">韓国と日本の文化</div>

          <div className="lp-hero-copy">
            <h1 className="lp-hero-title">
              <span className="lp-line"><span>Tu puerta a</span></span>
              <span className="lp-line"><span>Japón y</span></span>
              <span className="lp-line"><span className="lp-red">Corea.</span></span>
            </h1>
            <p className="lp-hero-text">
              Compra álbumes de K-pop, figuras y manga, aprende japonés y coreano con tus canciones y
              animes favoritos, y descubre la cultura que amas, todo en un solo lugar.
            </p>
            <div className="lp-hero-actions">
              <button className="lp-btn lp-btn-red" onClick={onLogin} id="lp-hero-start">Únete a HIKARI</button>
              <Link className="lp-btn lp-btn-ghost" to="/tienda">Ver tienda</Link>
            </div>
          </div>

          <div className="lp-hero-art">
            <img src={heroImg} alt="Ilustración de cultura pop japonesa y coreana frente a un torii" />
            <span className="lp-chip lp-chip-a">K-POP</span>
            <span className="lp-chip lp-chip-b">ANIME</span>
            <span className="lp-chip lp-chip-c">한국어 · 日本語</span>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="lp-marquee" aria-hidden="true">
          <div className="lp-marquee-track">
            {[0, 1].map((k) => (
              <div className="lp-marquee-set" key={k}>
                {["K-POP", "光", "ANIME", "한국어", "MANGA", "日本語", "LIGHTSTICKS", "히카리"].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* TIENDA EDITORIAL */}
        <section className="lp-section lp-store-showcase" id="tienda">
          <div className="lp-store-head lp-reveal">
            <div className="lp-store-title-wrap">
              <span className="lp-store-tag">MERCHANDISE &amp; COLLECTIBLES</span>
              <h2 className="lp-store-title">Lo más buscado del momento</h2>
              <p className="lp-store-desc">
                Colección oficial y novedades exclusivas importadas de Corea y Japón.
              </p>
            </div>
            <Link to={STORE_BASE} className="lp-store-more-link">
              Ver todos los productos <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Banner Responsivo: Lo Nuevo que Llegó a la Tienda (PC & Móvil) */}
          <div className="lp-reveal" style={{ width: "100%", marginBottom: "2rem" }}>
            <StoreNewArrivalsBanner compact={true} showMeta={false} />
          </div>

          <div className="lp-products-grid">
            {data.destacados.map((p) => {
              const agotado = p.stock <= 0;
              return (
                <article className="lp-prod-card" key={p.id}>
                  <Link to={`${STORE_BASE}/producto/${p.id}`} className="lp-prod-media">
                    <div className="lp-prod-img-box">
                      <img
                        src={p.imagen}
                        alt={p.nombre}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    </div>
                    {p.novedad && <span className="lp-prod-badge-new">NEW</span>}
                    {p.destacado && !p.novedad && <span className="lp-prod-badge-hot">BEST</span>}
                  </Link>

                  <div className="lp-prod-info">
                    <span className="lp-prod-cat">{p.categoria} · {p.subcategoria}</span>
                    <h3 className="lp-prod-title">
                      <Link to={`${STORE_BASE}/producto/${p.id}`}>{p.nombre}</Link>
                    </h3>
                    <div className="lp-prod-price-row">
                      <span className="lp-prod-price">{fmtPrice(p.precio)}</span>
                      {agotado && <span className="lp-prod-stock-out">Agotado</span>}
                    </div>
                    <div className="lp-prod-actions">
                      <button
                        type="button"
                        className="lp-prod-btn"
                        onClick={() => navigate(`/tienda/producto/${p.id}`)}
                        disabled={agotado}
                      >
                        {agotado ? "Sin stock" : "Ver detalle"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="lp-store-bottom-cta">
            <Link to={STORE_BASE} className="lp-store-cta-btn">
              Explorar catálogo completo
            </Link>
          </div>
        </section>

        {/* STATS */}
        <section className="lp-stats">
          <div><b className="lp-count" data-to={data.productos.length}>0</b><span>Productos en catálogo</span></div>
          <div><b className="lp-count" data-to={data.cursos.length}>0</b><span>Cursos de idiomas</span></div>
          <div><b className="lp-count" data-to={data.alumnos}>0</b><span>Estudiantes activos</span></div>
          <div><b className="lp-count" data-to={data.artistas.length + data.animes.length}>0</b><span>Artistas y animes</span></div>
        </section>

        {/* ACADEMIA EXPERIENCIA CALIGRÁFICA INTERACTIVA */}
        <AcademyCalligraphy />

        {/* VIDEO BANNER RESPONSIVO (PC & MÓVIL) */}
        <section className="lp-video-banner lp-reveal" aria-label="Video promocional HIKARI">
          <video
            className="lp-video lp-video-pc"
            src={videoPc}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
          />
          <video
            className="lp-video lp-video-movil"
            src={videoMovil}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
          />
        </section>

        {/* CULTURA */}
        <section className="lp-section lp-culture" id="cultura">
          <div className="lp-head lp-reveal">
            <span className="lp-tag">文化 · Contenido cultural</span>
            <h2>Noticias, <em>artistas</em> y <em>anime</em></h2>
          </div>
          <div className="lp-news">
            {data.articulos.map((a) => (
              <article className="lp-article" key={a.id}>
                <span className="lp-article-cat">{a.categoria}</span>
                <h3>{a.titulo}</h3>
                <small>{a.autor} · {a.fecha}</small>
              </article>
            ))}
          </div>
          <div className="lp-pills">
            {data.artistas.map((a) => (
              <div className="lp-pill lp-pill-kpop" key={a.id}><b>{a.nombre}</b><span>{a.agencia}</span></div>
            ))}
            {data.animes.map((a) => (
              <div className="lp-pill lp-pill-anime" key={a.id}><b>{a.titulo}</b><span>{a.estudio}</span></div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="lp-cta lp-cta-banner lp-reveal">
          <div className="lp-cta-bg">
            <img src={bannerBbImg} alt="Banner HIKARI" loading="lazy" />
            <div className="lp-cta-overlay" />
          </div>
          <div className="lp-cta-content">
            <h2>Tu pasión por Asia empieza aquí</h2>
            <p>Crea tu cuenta para comprar, estudiar y sumarte a la comunidad HIKARI.</p>
            <button className="lp-btn lp-btn-light" onClick={onLogin} id="lp-cta-start">Crear mi cuenta</button>
          </div>
        </section>
      </main>

      <HikariFooter />
    </div>
  );
}
