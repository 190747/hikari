import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import StoreHeader from "../store/StoreHeader";
import HikariFooter from "../common/HikariFooter";
import { INITIAL_NEWS_POSTS } from "./newsData";
import { EcosystemService } from "../../services/hikariEcosystemService";
import videoPc from "../../assets/BANNER PC.mp4";
import videoMovil from "../../assets/BANNER MOVIL.mp4";
import "./IdolNews.css";

const STORAGE_KEY_LIKES = "hikari_idol_news_likes_v1";
const STORAGE_KEY_COMMENTS = "hikari_idol_news_comments_v1";
const STORAGE_KEY_SAVED = "hikari_idol_news_saved_v1";

export default function IdolNewsPage() {
  const { currentUser, userProfile } = useAuth();

  // Nombre de usuario para comentar
  const activeUserName = userProfile?.nombre || (currentUser?.email ? currentUser.email.split("@")[0] : "Fan HIKARI");
  const activeUserInitial = activeUserName.charAt(0).toUpperCase();

  // Estados de Likes y Guardados
  const [likesState, setLikesState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LIKES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedPosts, setSavedPosts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SAVED);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Combinar publicaciones creadas desde el panel Superadmin con el feed oficial
  const [newsPosts] = useState(() => [
    ...EcosystemService.getNoticiasFeed(),
    ...INITIAL_NEWS_POSTS
  ]);

  // Estados de Comentarios dinámicos
  const [commentsState, setCommentsState] = useState(() => {
    let parsed = {};
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMMENTS);
      if (saved) parsed = JSON.parse(saved);
    } catch (err) {
      console.warn("Error leyendo comentarios guardados:", err);
    }
    // Inicializar asegurando que cada post tenga sus comentarios
    const initialMap = {};
    [...EcosystemService.getNoticiasFeed(), ...INITIAL_NEWS_POSTS].forEach((post) => {
      initialMap[post.id] = (parsed && parsed[post.id] && parsed[post.id].length > 0) ? parsed[post.id] : (post.comments || []);
    });
    return initialMap;
  });

  // Inputs de nuevo comentario por post
  const [commentInputs, setCommentInputs] = useState({});

  // Captions expandidos
  const [expandedCaptions, setExpandedCaptions] = useState({});

  // Animaciones de corazón doble tap (postId => boolean)
  const [burstHearts, setBurstHearts] = useState({});

  // Toast flotante
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimeoutRef = useRef(null);

  // Mostrar todos los comentarios por post
  const [expandedComments, setExpandedComments] = useState({});

  // Persistir Likes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LIKES, JSON.stringify(likesState));
    } catch (err) {
      console.warn("Error guardando likes:", err);
    }
  }, [likesState]);

  // Persistir Guardados
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedPosts));
    } catch (err) {
      console.warn("Error guardando posts:", err);
    }
  }, [savedPosts]);

  // Persistir Comentarios
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMMENTS, JSON.stringify(commentsState));
    } catch (err) {
      console.warn("Error guardando comentarios:", err);
    }
  }, [commentsState]);

  // Mostrar Toast
  const showToast = (msg) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Toggle Like / Cheer Weverse
  const toggleLike = (postId, e) => {
    if (e) e.stopPropagation();
    setLikesState((prev) => {
      const isCurrentlyLiked = Boolean(prev[postId]);
      if (!isCurrentlyLiked) {
        showToast("Has apoyado esta publicación.");
      }
      return {
        ...prev,
        [postId]: !isCurrentlyLiked
      };
    });
  };

  // Doble click / doble tap en imagen para Like
  const handleMediaDoubleClick = (postId) => {
    // Activar animación de corazón gigante Weverse
    setBurstHearts((prev) => ({ ...prev, [postId]: true }));
    setTimeout(() => {
      setBurstHearts((prev) => ({ ...prev, [postId]: false }));
    }, 850);

    // Asegurar que quede marcado con like
    setLikesState((prev) => ({
      ...prev,
      [postId]: true
    }));
  };

  // Toggle Guardar Post
  const toggleSave = (postId) => {
    setSavedPosts((prev) => {
      const isSaved = Boolean(prev[postId]);
      const next = { ...prev, [postId]: !isSaved };
      showToast(!isSaved ? "Guardado en tus favoritos de HIKARI." : "Eliminado de tus guardados.");
      return next;
    });
  };

  // Compartir Post
  const handleShare = (post) => {
    const shareUrl = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${post.idolName} - ${post.campaignTitle} en HIKARI Weverse Feed: ${shareUrl}`);
      showToast("Enlace oficial copiado al portapapeles.");
    } else {
      showToast("Enlace de publicación listo para compartir");
    }
  };

  // Manejar envío de nuevo comentario
  const handleAddComment = (postId, e) => {
    e.preventDefault();
    const text = (commentInputs[postId] || "").trim();
    if (!text) return;

    const newComment = {
      id: "c-" + Date.now(),
      author: activeUserName.toLowerCase().replace(/\s+/g, "_"),
      authorName: activeUserName,
      text,
      timeAgo: "Justo ahora",
      likes: 0
    };

    setCommentsState((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] || [])]
    }));

    setCommentInputs((prev) => ({
      ...prev,
      [postId]: ""
    }));

    showToast("Comentario publicado correctamente.");
  };

  // Dar like a un comentario específico
  const toggleCommentLike = (postId, commentId) => {
    setCommentsState((prev) => {
      const list = prev[postId] || [];
      const updated = list.map((c) => {
        if (c.id === commentId) {
          const isLiked = c.userLiked;
          return {
            ...c,
            userLiked: !isLiked,
            likes: isLiked ? Math.max(0, (c.likes || 1) - 1) : (c.likes || 0) + 1
          };
        }
        return c;
      });
      return { ...prev, [postId]: updated };
    });
  };

  return (
    <div className="in-container">
      {/* Header oficial del ecosistema HIKARI */}
      <StoreHeader />

      {/* Video Banner Promocional Responsivo al Inicio (PC & Móvil) */}
      <section className="in-video-banner" aria-label="Video promocional HIKARI Idols">
        <video
          className="in-video in-video-pc"
          src={videoPc}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
        />
        <video
          className="in-video in-video-movil"
          src={videoMovil}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
        />
      </section>

      {/* Hero Editorial de Noticias */}
      <section className="in-hero-banner">
        <div className="in-hero-badge">
          <span className="in-hero-badge-dot"></span>
          HIKARI EDITORIAL · ACTUALIDAD K-POP
        </div>
        <h1 className="in-hero-title">
          K-Pop <span>Idol News</span> y Campañas
        </h1>
        <p className="in-hero-subtitle">
          Actualizaciones oficiales, colaboraciones de moda internacional y lanzamientos destacados de tus artistas favoritos en HIKARI.
        </p>
      </section>

      {/* Feed Principal de Publicaciones con Tarjetas Blancas */}
      <main className="in-feed-container">
        {newsPosts.map((post) => {
          const isLiked = Boolean(likesState[post.id]);
          const isSaved = Boolean(savedPosts[post.id]);
          const currentLikesCount = post.initialLikes + (isLiked ? 1 : 0);
          const commentsList = commentsState[post.id] || [];
          const isCaptionExpanded = Boolean(expandedCaptions[post.id]);
          const isCommentsExpanded = Boolean(expandedComments[post.id]);

          return (
            <article key={post.id} className="in-post-card" id={post.id}>
              {/* Header del Post Weverse */}
              <header className="in-post-header">
                <div className="in-post-user-info">
                  <div className="in-post-avatar-ring">
                    <div className="in-post-avatar" style={{ backgroundColor: post.avatarBg }}>
                      {post.avatarText}
                    </div>
                  </div>

                  <div className="in-post-user-meta">
                    <div className="in-post-handle-row">
                      <span className="wv-idol-name">{post.idolName}</span>
                      {post.koreanName && (
                        <span className="wv-korean-name">({post.koreanName})</span>
                      )}
                      {/* Badge Weverse ARTIST */}
                      <span className="wv-artist-badge" title="Artista Oficial Verificado">
                        ARTIST
                      </span>
                      <svg
                        className="in-verified-badge"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-label="Cuenta oficial verificada"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>

                    <div className="wv-post-subrow">
                      <span className="wv-community-tag">{post.communityName || post.group}</span>
                      <span className="wv-dot">•</span>
                      <time className="wv-time">{post.dateFull || post.timeAgo}</time>
                      <span className="wv-dot">•</span>
                      <span className="wv-location">{post.location.split('·')[0].trim()}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="in-post-more-btn"
                  onClick={() => handleShare(post)}
                  title="Opciones de publicación"
                  aria-label="Más opciones"
                >
                  •••
                </button>
              </header>

              {/* Media / Imagen Responsiva (PC vs Móvil) */}
              <div
                className="in-post-media-container"
                onDoubleClick={() => handleMediaDoubleClick(post.id)}
                title="Doble toque para dar Cheer / Like"
              >
                {/* Corazón flotante Weverse al hacer doble click */}
                {burstHearts[post.id] && (
                  <svg
                    className="in-burst-heart"
                    width="100"
                    height="100"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                )}

                {/* 
                  TAG PICTURE RESPONSIVO ESTRICTO:
                  - En Móvil (<= 768px): Carga las imágenes de móvil (1.png, 2.png, 3.png) en formato vertical.
                  - En PC (> 768px): Carga las imágenes de PC (11.png, 12.png, 13.png) en formato horizontal.
                */}
                <picture className="in-post-picture">
                  <source media="(max-width: 768px)" srcSet={post.mobileImage} />
                  <img
                    src={post.pcImage}
                    alt={post.alt}
                    className="in-post-img"
                    loading="lazy"
                  />
                </picture>
              </div>

              {/* Barra de Acciones Weverse (Cheer, Comentar, Compartir, Guardar) */}
              <div className="in-post-actions">
                <div className="in-actions-left">
                  {/* Botón Weverse Cheer (응원하기) */}
                  <button
                    type="button"
                    className={`wv-cheer-btn ${isLiked ? "liked" : ""}`}
                    onClick={(e) => toggleLike(post.id, e)}
                    aria-label={isLiked ? "Ya no animar" : "Animar / Cheer"}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <span>Cheer</span>
                    <strong>{currentLikesCount.toLocaleString("es-MX")}</strong>
                  </button>

                  {/* Botón de Comentarios Weverse */}
                  <button
                    type="button"
                    className="wv-comment-nav-btn"
                    onClick={() => {
                      const input = document.getElementById(`comment-input-${post.id}`);
                      if (input) input.focus();
                    }}
                    aria-label="Comentar"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    <span>Comentarios</span>
                    <strong>{commentsList.length}</strong>
                  </button>
                </div>

                <div className="in-actions-right">
                  {/* Botón de Compartir */}
                  <button
                    type="button"
                    className="wv-icon-btn"
                    onClick={() => handleShare(post)}
                    aria-label="Compartir publicación"
                    title="Compartir publicación"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>

                  {/* Botón de Guardar */}
                  <button
                    type="button"
                    className={`wv-icon-btn ${isSaved ? "saved" : ""}`}
                    onClick={() => toggleSave(post.id)}
                    aria-label={isSaved ? "Guardado" : "Guardar publicación"}
                    title={isSaved ? "Guardado en HIKARI" : "Guardar"}
                  >
                    {isSaved ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Cuerpo del Post y Texto Editorial Weverse */}
              <div className="in-post-body">
                {/* Badges de Campaña y Actualización Exclusiva */}
                <div className="wv-campaign-tag-row">
                  <span className="in-post-campaign-pill">
                    {post.campaignTitle}
                  </span>
                  <span className="wv-exclusive-label">
                    ✨ ARTIST OFFICIAL UPDATE
                  </span>
                </div>

                {/* Titular */}
                <h2 className="in-post-headline">
                  {post.headline}
                </h2>

                {/* Texto investigado / Caption Weverse */}
                <div className="in-post-caption-box">
                  <span className={!isCaptionExpanded ? "in-post-caption-collapsed" : ""}>
                    {post.caption}
                  </span>
                </div>

                <button
                  type="button"
                  className="in-expand-caption-btn"
                  onClick={() =>
                    setExpandedCaptions((prev) => ({
                      ...prev,
                      [post.id]: !prev[post.id]
                    }))
                  }
                >
                  {isCaptionExpanded ? "Ver menos" : "... leer artículo completo"}
                </button>

                {/* Hashtags Weverse */}
                <div className="in-post-hashtags">
                  {post.hashtags.map((tag) => (
                    <span key={tag} className="in-hashtag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Sección de Comentarios en Tarjeta Blanca */}
                <div className="in-comments-section">
                  {commentsList.length > 2 && (
                    <button
                      type="button"
                      className="in-view-all-comments-btn"
                      onClick={() =>
                        setExpandedComments((prev) => ({
                          ...prev,
                          [post.id]: !prev[post.id]
                        }))
                      }
                    >
                      {isCommentsExpanded
                        ? "Ocultar comentarios anteriores"
                        : `Ver los ${commentsList.length} comentarios de la comunidad Weverse`}
                    </button>
                  )}

                  {/* Lista de Comentarios */}
                  <div className="in-comments-list">
                    {(isCommentsExpanded ? commentsList : commentsList.slice(0, 2)).map((comment) => (
                      <div key={comment.id} className="in-comment-row">
                        <div className="in-comment-left">
                          <div>
                            <span className="in-comment-author">@{comment.author}</span>
                            <span className="in-comment-text">{comment.text}</span>
                          </div>
                          <div className="in-comment-meta">
                            <span>{comment.timeAgo}</span>
                            <span>•</span>
                            <span>{comment.likes || 0} cheers</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`in-comment-like-btn ${comment.userLiked ? "liked" : ""}`}
                          onClick={() => toggleCommentLike(post.id, comment.id)}
                          title="Dar cheer al comentario"
                        >
                          {comment.userLiked ? "❤️" : "🤍"}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Formulario para comentar */}
                  <form
                    className="in-add-comment-form"
                    onSubmit={(e) => handleAddComment(post.id, e)}
                  >
                    <div className="in-my-avatar-mini" title={`Comentando como ${activeUserName}`}>
                      {activeUserInitial}
                    </div>

                    <input
                      id={`comment-input-${post.id}`}
                      type="text"
                      className="in-comment-input"
                      placeholder={`Escribe un mensaje para el artista como @${activeUserName.toLowerCase().replace(/\s+/g, "_")}...`}
                      value={commentInputs[post.id] || ""}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({
                          ...prev,
                          [post.id]: e.target.value
                        }))
                      }
                    />

                    <button
                      type="submit"
                      className="in-comment-submit-btn"
                      disabled={!(commentInputs[post.id] || "").trim()}
                    >
                      Publicar
                    </button>
                  </form>
                </div>
              </div>
            </article>
          );
        })}
      </main>

      {/* Toast Flotante */}
      {toastMessage && (
        <div className="in-toast" role="alert">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer oficial del ecosistema HIKARI */}
      <HikariFooter />
    </div>
  );
}
