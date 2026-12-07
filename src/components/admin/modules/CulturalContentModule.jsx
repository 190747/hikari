import { useState } from "react";

export default function CulturalContentModule({
  currentSubmenu,
  noticiasFeed = [],
  articulos,
  artistas,
  animes,
  onGuardarNoticiaFeed,
  onEliminarNoticiaFeed,
  onGuardarArticulo,
  onEliminarArticulo,
  onGuardarArtista,
  onGuardarAnime,
  onShowToast
}) {
  // Modal para Publicación en Vivo de Idols News (/noticias)
  const [modalArticulo, setModalArticulo] = useState({ abierto: false, art: null });
  const [artForm, setArtForm] = useState({
    idolName: "BTS",
    group: "BTS",
    handle: "bts.bighitofficial",
    location: "Seúl, Corea del Sur",
    headline: "",
    caption: "",
    pcImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&q=80",
    hashtags: "#HikariIdolNews #KPop #BTS"
  });

  // Modal para Artista K-Pop
  const [modalArtista, setModalArtista] = useState({ abierto: false, artista: null });
  const [artistaForm, setArtistaForm] = useState({
    nombre: "",
    agencia: "",
    debut: "2024",
    miembros: "",
    fandom: "",
    activo: true
  });

  // Modal para Anime
  const [modalAnime, setModalAnime] = useState({ abierto: false, anime: null });
  const [animeForm, setAnimeForm] = useState({
    titulo: "",
    estudio: "MAPPA",
    genero: "Acción, Shonen",
    episodios: "12+",
    temporada: "2026",
    destacado: true
  });

  const abrirCrearArticulo = () => {
    setArtForm({
      idolName: "",
      group: "BTS",
      handle: "hikari.oficial",
      location: "Seúl / Ciudad de México",
      headline: "",
      caption: "",
      pcImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&q=80",
      hashtags: "#HikariIdolNews #KPop"
    });
    setModalArticulo({ abierto: true, art: null });
  };

  const handleSubmitArticulo = (e) => {
    e.preventDefault();
    if (!artForm.headline.trim()) {
      onShowToast("El titular de la publicación es obligatorio", "error");
      return;
    }
    if (onGuardarNoticiaFeed) {
      onGuardarNoticiaFeed(artForm);
    } else {
      onGuardarArticulo({ titulo: artForm.headline, categoria: artForm.group, autor: artForm.idolName || "HIKARI", estado: "publicado" });
    }
    onShowToast("Publicación enviada en vivo a Idols News (/noticias)");
    setModalArticulo({ abierto: true ? false : false, art: null });
  };

  const abrirCrearArtista = () => {
    setArtistaForm({
      nombre: "",
      agencia: "",
      debut: "2024",
      miembros: "",
      fandom: "",
      activo: true
    });
    setModalArtista({ abierto: true, artista: null });
  };

  const handleSubmitArtista = (e) => {
    e.preventDefault();
    if (!artistaForm.nombre.trim()) {
      onShowToast("El nombre del artista o grupo es requerido", "error");
      return;
    }
    onGuardarArtista(artistaForm);
    onShowToast("Artista o grupo agregado");
    setModalArtista({ abierto: false, artista: null });
  };

  const abrirCrearAnime = () => {
    setAnimeForm({
      titulo: "",
      estudio: "",
      genero: "Shonen, Fantasía",
      episodios: "24",
      temporada: "2026",
      destacado: true
    });
    setModalAnime({ abierto: true, anime: null });
  };

  const handleSubmitAnime = (e) => {
    e.preventDefault();
    if (!animeForm.titulo.trim()) {
      onShowToast("El título del anime es requerido", "error");
      return;
    }
    onGuardarAnime(animeForm);
    onShowToast("Entrada de Anime registrada");
    setModalAnime({ abierto: false, anime: null });
  };

  return (
    <div className="module-container">
      {/* Header del Módulo */}
      <div className="module-header-flex">
        <div>
          <h2>
            Portal de Contenido Cultural
            <span className="hanko-stamp">文化 情報</span>
          </h2>
          <p>
            Publicación de noticias, cobertura de grupos y artistas K-Pop, enciclopedia anime y banners promocionales.
          </p>
        </div>

        {currentSubmenu === "cultural-kpop" ? (
          <button type="button" className="admin-btn-primary" onClick={abrirCrearArtista}>
            Registrar Artista K-Pop
          </button>
        ) : currentSubmenu === "cultural-anime" ? (
          <button type="button" className="admin-btn-primary" onClick={abrirCrearAnime}>
            Registrar Anime
          </button>
        ) : (
          <button type="button" className="admin-btn-primary" onClick={abrirCrearArticulo}>
            Nueva Publicación
          </button>
        )}
      </div>

      {/* SUBVISTA 1: PUBLICACIONES EN VIVO PARA IDOLS NEWS (/noticias) */}
      {(currentSubmenu === "cultural-noticias" || !currentSubmenu) && (
        <div className="submodule-view">
          <div className="executive-card" style={{ marginBottom: "1rem" }}>
            <h3 style={{ marginBottom: "0.35rem" }}>Publicaciones en Vivo — Idols News</h3>
            <p style={{ color: "#6d5e53", fontSize: "0.84rem", margin: 0 }}>
              Las publicaciones creadas aquí aparecen inmediatamente al inicio de la sección <strong>Idols News (/noticias)</strong> junto con el feed oficial.
            </p>
          </div>

          <div className="admin-table-container">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Publicación</th>
                    <th>Grupo / Comunidad</th>
                    <th>Handle</th>
                    <th>Fecha</th>
                    <th>Origen</th>
                    <th style={{ textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {noticiasFeed.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: "center", padding: "2rem", color: "#6d5e53" }}>
                        Aún no hay publicaciones personalizadas. Haz clic en <strong>«Nueva Publicación»</strong> para publicar directo en Idols News.
                      </td>
                    </tr>
                  ) : (
                    noticiasFeed.map((post) => (
                      <tr key={post.id}>
                        <td>
                          <div className="user-cell-content">
                            {post.pcImage && <img src={post.pcImage} alt={post.headline} className="prod-table-thumb" />}
                            <div className="user-cell-info">
                              <span className="user-cell-name">{post.headline}</span>
                              <span className="user-cell-sub">{post.idolName} • {post.location}</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="badge-role administrador">{post.group}</span></td>
                        <td style={{ color: "#6d5e53", fontSize: "0.8rem" }}>@{post.handle}</td>
                        <td className="table-date-text">{post.dateFull}</td>
                        <td><span className="badge-status activo">● En vivo (/noticias)</span></td>
                        <td>
                          <div className="table-actions-group" style={{ justifyContent: "flex-end" }}>
                            <button
                              type="button"
                              className="action-text-btn delete-btn"
                              onClick={() => {
                                onEliminarNoticiaFeed?.(post.id);
                                onShowToast("Publicación eliminada de Idols News");
                              }}
                              title="Eliminar publicación"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 2: ARTISTAS & GRUPOS K-POP */}
      {currentSubmenu === "cultural-kpop" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Directorio Oficial de Grupos y Artistas K-Pop
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Perfiles, agencias de entretenimiento, integrantes oficiales y clubes de fans autorizados.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Artista / Grupo</th>
                    <th>Agencia</th>
                    <th>Debut</th>
                    <th>Integrantes</th>
                    <th>Fandom Oficial</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {artistas.map((art) => (
                    <tr key={art.id}>
                      <td>
                        <strong style={{ color: "#8b0101", fontSize: "0.9rem" }}>{art.nombre}</strong>
                      </td>
                      <td style={{ fontWeight: 600 }}>{art.agencia}</td>
                      <td>{art.debut}</td>
                      <td style={{ fontSize: "0.8rem", color: "#5a4b3f" }}>{art.miembros}</td>
                      <td>
                        <span style={{ background: "#fbf0f0", border: "1px solid #f8b4b4", color: "#8b0101", padding: "2px 8px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: 700 }}>
                          {art.fandom}
                        </span>
                      </td>
                      <td>
                        <span className="badge-status activo">● Activo</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 3: MUNDO ANIME */}
      {currentSubmenu === "cultural-anime" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Catálogo y Fichas de Series de Anime
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Estudios de animación japoneses, temporadas de emisión y géneros vinculados a la academia y tienda.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Título Anime</th>
                    <th>Estudio de Animación</th>
                    <th>Género</th>
                    <th>Episodios</th>
                    <th>Temporada</th>
                    <th>Destacado</th>
                  </tr>
                </thead>
                <tbody>
                  {animes.map((ani) => (
                    <tr key={ani.id}>
                      <td>
                        <strong style={{ color: "#1a1615" }}>{ani.titulo}</strong>
                      </td>
                      <td style={{ fontWeight: 700, color: "#8b0101" }}>{ani.estudio}</td>
                      <td style={{ fontSize: "0.8rem" }}>{ani.genero}</td>
                      <td>{ani.episodios}</td>
                      <td style={{ fontSize: "0.78rem", color: "#6d5e53" }}>{ani.temporada}</td>
                      <td>
                        <span className="pill-badge-gold">Sí</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 4: BANNERS & PORTADAS */}
      {currentSubmenu === "cultural-banners" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Gestión de Banners y Campañas Destacadas
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Imágenes de cabecera para los módulos de la tienda, academia de idiomas y portal cultural.
            </p>

            <div className="banners-management-grid">
              <div className="banner-admin-card">
                <div className="banner-tag">Portada Principal</div>
                <h4>Lanzamiento Comeback NewJeans 2026</h4>
                <p>Enlace: /tienda/newjeans-get-up</p>
                <span className="badge-status activo">● Activo en Home</span>
              </div>

              <div className="banner-admin-card">
                <div className="banner-tag">Academia HIKARI</div>
                <h4>Aprende Japonés con Oshi no Ko & YOASOBI</h4>
                <p>Enlace: /academia/curso-japones-n5</p>
                <span className="badge-status activo">● Activo en Cursos</span>
              </div>

              <div className="banner-admin-card">
                <div className="banner-tag">Tienda Anime</div>
                <h4>Preventa Figuras Jujutsu Kaisen 1/7</h4>
                <p>Enlace: /tienda/categoria-anime</p>
                <span className="badge-status activo">● Activo en Tienda</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR ARTICULO
          ===================================================================== */}
      {modalArticulo.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalArticulo({ abierto: false, art: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Nueva Publicación Cultural
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalArticulo({ abierto: false, art: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitArticulo}>
              <div className="admin-modal-body">
                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Idol / Autor</label>
                    <input
                      type="text"
                      required
                      className="modal-input"
                      placeholder="Ej. Stray Kids, Jung Kook, HIKARI"
                      value={artForm.idolName}
                      onChange={(e) => setArtForm({ ...artForm, idolName: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Grupo o Categoría</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="Ej. BTS, Stray Kids, Anime"
                      value={artForm.group}
                      onChange={(e) => setArtForm({ ...artForm, group: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Titular Principal</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Nuevo álbum mundial y lanzamiento exclusivo en HIKARI Shop"
                    value={artForm.headline}
                    onChange={(e) => setArtForm({ ...artForm, headline: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Contenido / Descripción de la Publicación</label>
                  <textarea
                    rows={3}
                    className="modal-input"
                    placeholder="Escribe el texto completo que verán los fans en Idols News..."
                    value={artForm.caption}
                    onChange={(e) => setArtForm({ ...artForm, caption: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Handle (@usuario)</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="hikari.oficial"
                      value={artForm.handle}
                      onChange={(e) => setArtForm({ ...artForm, handle: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Ubicación / Fuente</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="Seúl / Ciudad de México"
                      value={artForm.location}
                      onChange={(e) => setArtForm({ ...artForm, location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>URL de Imagen</label>
                  <input
                    type="url"
                    className="modal-input"
                    placeholder="https://..."
                    value={artForm.pcImage}
                    onChange={(e) => setArtForm({ ...artForm, pcImage: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Hashtags</label>
                  <input
                    type="text"
                    className="modal-input"
                    placeholder="#HikariIdolNews #KPop #BTS"
                    value={artForm.hashtags}
                    onChange={(e) => setArtForm({ ...artForm, hashtags: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalArticulo({ abierto: false, art: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Publicar en Idols News
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR ARTISTA K-POP
          ===================================================================== */}
      {modalArtista.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalArtista({ abierto: false, artista: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Registrar Artista o Grupo K-Pop
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalArtista({ abierto: false, artista: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitArtista}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Nombre del Grupo / Solista</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. NewJeans / Stray Kids / IU"
                    value={artistaForm.nombre}
                    onChange={(e) => setArtistaForm({ ...artistaForm, nombre: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Agencia Discográfica</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="ADOR, JYP, SM, etc."
                      value={artistaForm.agencia}
                      onChange={(e) => setArtistaForm({ ...artistaForm, agencia: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Año de Debut</label>
                    <input
                      type="text"
                      className="modal-input"
                      value={artistaForm.debut}
                      onChange={(e) => setArtistaForm({ ...artistaForm, debut: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Miembros</label>
                  <input
                    type="text"
                    className="modal-input"
                    placeholder="Nombres de los integrantes separados por coma"
                    value={artistaForm.miembros}
                    onChange={(e) => setArtistaForm({ ...artistaForm, miembros: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Nombre del Fandom</label>
                  <input
                    type="text"
                    className="modal-input"
                    placeholder="Bunnies, STAY, etc."
                    value={artistaForm.fandom}
                    onChange={(e) => setArtistaForm({ ...artistaForm, fandom: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalArtista({ abierto: false, artista: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Guardar Perfil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR ANIME
          ===================================================================== */}
      {modalAnime.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalAnime({ abierto: false, anime: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Registrar Serie de Anime
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalAnime({ abierto: false, anime: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitAnime}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Título del Anime</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Jujutsu Kaisen / Demon Slayer"
                    value={animeForm.titulo}
                    onChange={(e) => setAnimeForm({ ...animeForm, titulo: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Estudio de Animación</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="MAPPA, ufotable, Bones..."
                      value={animeForm.estudio}
                      onChange={(e) => setAnimeForm({ ...animeForm, estudio: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Género</label>
                    <input
                      type="text"
                      className="modal-input"
                      value={animeForm.genero}
                      onChange={(e) => setAnimeForm({ ...animeForm, genero: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Total Episodios</label>
                    <input
                      type="text"
                      className="modal-input"
                      value={animeForm.episodios}
                      onChange={(e) => setAnimeForm({ ...animeForm, episodios: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Temporada / Año</label>
                    <input
                      type="text"
                      className="modal-input"
                      value={animeForm.temporada}
                      onChange={(e) => setAnimeForm({ ...animeForm, temporada: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalAnime({ abierto: false, anime: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Registrar Anime
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
