import { useState, useEffect, lazy, Suspense } from 'react';
import { useAuth } from './context/AuthContext';
import Landing from './components/Landing';
import HikuGlobalAgent from './components/common/HikuGlobalAgent';
import PwaInstallPrompt from './components/common/PwaInstallPrompt';
import './components/Landing.css';

import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ACADEMY_BASE } from './components/academy/academyConfig';
import { STORE_BASE } from './components/store/storeConfig';

const AuthCard = lazy(() => import('./components/AuthCard'));
const SuperAdminDashboard = lazy(() => import('./components/SuperAdminDashboard'));
const UserProfilePage = lazy(() => import('./components/profile/UserProfilePage'));
const IdolNewsPage = lazy(() => import('./components/news/IdolNewsPage'));
const AcademyRoutes = lazy(() => import('./components/academy/AcademyRoutes'));
const StoreRoutes = lazy(() => import('./components/store/StoreRoutes'));

function MainFlow() {
  const { currentUser, userProfile, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from;
  const [adminView, setAdminView] = useState(true);
  const [showAuth, setShowAuth] = useState(Boolean(from));

  // Tras iniciar sesión, volver a la ruta que el usuario quería visitar
  useEffect(() => {
    if (currentUser && from) navigate(from, { replace: true });
  }, [currentUser, from, navigate]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f7f5f0',
          color: '#1a1615',
          gap: '1rem',
          fontFamily: 'var(--font-main, sans-serif)'
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            border: '3px solid #e0d7cd',
            borderTopColor: '#8b0101',
            borderRadius: '50%',
            animation: 'hikariSpin 0.8s linear infinite'
          }}
        />
        <style>{`@keyframes hikariSpin { to { transform: rotate(360deg); } }`}</style>
        <span
          style={{
            letterSpacing: '2px',
            fontSize: '0.85rem',
            color: '#7b6b5e',
            fontWeight: 600,
            textTransform: 'uppercase'
          }}
        >
          HIKARI 光 • Conectando Ecosistema...
        </span>
      </div>
    );
  }

  // Sin usuario: landing de inicio; al pulsar "Ingresar" se muestra Login / Registro
  if (!currentUser) {
    if (!showAuth) {
      return <Landing onLogin={() => setShowAuth(true)} />;
    }
    return (
      <>
        <button className="lp-back" onClick={() => setShowAuth(false)}>← Volver a HIKARI</button>
        <AuthCard />
      </>
    );
  }

  // Si el usuario tiene rol de superadmin y está en vista de panel (y no ha pedido ver el perfil o landing)
  if (userProfile?.rol === 'superadmin' && adminView && !showAuth) {
    return (
      <SuperAdminDashboard
        onSwitchToProfile={() => navigate('/perfil')}
        onSwitchToSite={() => setAdminView(false)}
      />
    );
  }

  // Vista de perfil para clientes o superadmin en modo perfil
  if (showAuth) {
    return (
      <UserProfilePage />
    );
  }

  // Usuario autenticado navegando HIKARI: landing completa con nav interactivo
  return (
    <Landing
      onLogin={() => navigate('/perfil')}
      onProfile={() => navigate('/perfil')}
      onSwitchToAdmin={
        userProfile?.rol === 'superadmin' ? () => setAdminView(true) : null
      }
    />
  );
}

// La academia y perfil requieren sesión iniciada; si no, vuelve al inicio (landing/login)
function RequireAuth({ children }) {
  const { currentUser } = useAuth();
  const location = useLocation();
  return currentUser ? children : <Navigate to="/" replace state={{ from: location.pathname }} />;
}

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<MainFlow />} />
          <Route
            path="/perfil"
            element={
              <RequireAuth>
                <UserProfilePage />
              </RequireAuth>
            }
          />
          {/* Noticias de Idols Feed Estilo Weverse */}
          <Route path="/noticias" element={<IdolNewsPage />} />
          {/* Tienda: catálogo público; checkout y "mis pedidos" piden sesión */}
          <Route path={`${STORE_BASE}/*`} element={<StoreRoutes />} />
          <Route
            path={`${ACADEMY_BASE}/*`}
            element={
              <RequireAuth>
                <AcademyRoutes />
              </RequireAuth>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      {/* Agente de Inteligencia Artificial Integral HIKU disponible en toda la plataforma */}
      <HikuGlobalAgent />
      <PwaInstallPrompt />
    </>
  );
}

export default App;
