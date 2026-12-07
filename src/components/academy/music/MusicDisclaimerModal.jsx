import "./MusicLearning.css";

/**
 * =============================================================================
 * HIKARI ACADEMY — Modal de Aviso Legal y Académico Obligatorio
 * =============================================================================
 * Presenta el aviso obligatorio de prototipo académico antes de iniciar
 * la experiencia musical de BTS, requiriendo confirmación del estudiante.
 */
export default function MusicDisclaimerModal({ isOpen, onAccept, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="hk-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-disclaimer-title">
      <div className="hk-disclaimer-modal-card">
        <div className="hk-modal-header">
          <span className="hk-modal-icon" aria-hidden="true">⚖️</span>
          <div>
            <span className="hk-modal-badge">HIKARI Academy · Prototipo Escolar</span>
            <h3 id="modal-disclaimer-title" className="hk-modal-title">
              Aviso Inicial de Propiedad Intelectual
            </h3>
          </div>
        </div>

        <div className="hk-modal-body">
          <p className="hk-modal-formal-text">
            &ldquo;Este módulo es un prototipo académico de HIKARI Academy. Las obras musicales pertenecen
            a sus respectivos titulares de derechos. HIKARI no está afiliado a BTS ni a sus representantes.
            El uso de música comercial requiere las autorizaciones correspondientes; este aviso no sustituye
            dichas autorizaciones.&rdquo;
          </p>

          <div className="hk-modal-callout">
            <span aria-hidden="true">🔒</span>
            <small>
              No publicar ni distribuir archivos musicales sin autorización. El contenido didáctico
              utiliza oraciones formativas originales sin reproducir letras comerciales protegidas.
            </small>
          </div>
        </div>

        <div className="hk-modal-footer">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="hk-modal-btn hk-modal-btn--secondary"
            >
              Regresar
            </button>
          )}

          <button
            type="button"
            onClick={onAccept}
            className="hk-modal-btn hk-modal-btn--primary"
            id="btn-accept-music-disclaimer"
          >
            Entendido, continuar 🎵 →
          </button>
        </div>
      </div>
    </div>
  );
}
