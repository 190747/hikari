import { useState, useEffect } from "react";
import "./PwaInstallPrompt.css";

const DISMISS_KEY = "hikari_pwa_prompt_dismissed_v1";

/**
 * Aviso discreto para instalar HIKARI como aplicación (PWA) y estado offline.
 */
export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIosGuide, setIsIosGuide] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);

    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    // Detectar iPhone / iPad que aún no esté instalado como PWA
    const ua = window.navigator.userAgent || "";
    const isIos = /iphone|ipad|ipod/i.test(ua);
    const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
    if (isIos && !isStandalone && !sessionStorage.getItem(DISMISS_KEY)) {
      setIsIosGuide(true);
      setShowBanner(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      if (sessionStorage.getItem(DISMISS_KEY)) return;
      setIsIosGuide(false);
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    const handleInstalled = () => {
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setShowBanner(false);
  };

  return (
    <>
      {isOffline && (
        <div className="hk-offline-pill" role="status" aria-live="polite">
          Modo sin conexión: mostrando contenido guardado en caché
        </div>
      )}

      {showBanner && (
        <aside className="hk-pwa-banner" role="dialog" aria-label="Instalar aplicación HIKARI">
          <div className="hk-pwa-banner-info">
            <img src="/pwa-192x192.png" alt="HIKARI App" className="hk-pwa-icon" />
            <div>
              <strong>Instalar HIKARI App</strong>
              {isIosGuide ? (
                <p>En iPhone: toca <strong>Compartir (↑)</strong> y elige <strong>«Agregar a inicio»</strong>.</p>
              ) : (
                <p>Acceso directo desde tu dispositivo y navegación más rápida.</p>
              )}
            </div>
          </div>
          <div className="hk-pwa-actions">
            <button type="button" className="hk-pwa-dismiss" onClick={handleDismiss}>
              {isIosGuide ? "Entendido" : "Ahora no"}
            </button>
            {!isIosGuide && (
              <button type="button" className="hk-pwa-install" onClick={handleInstall}>
                Instalar
              </button>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
