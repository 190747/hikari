import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import logoImg from "../assets/logoh.png";
import { useNavigate } from "react-router-dom";
import UserProfilePage from "./profile/UserProfilePage";
import "./AuthCard.css";

export default function AuthCard({ onSwitchToAdmin }) {
  const { currentUser, userProfile, iniciarSesion, iniciarSesionConGoogle, registrar, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form states
  const [formData, setFormData] = useState({
    nombre: "",
    nombreusuario: "",
    correo: "",
    password: "",
    rol: "cliente"
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setErrorMsg("");
  };

  const handleRoleSelect = (selectedRole) => {
    setFormData((prev) => ({
      ...prev,
      rol: selectedRole
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (isLogin) {
        await iniciarSesion(formData.correo, formData.password);
        setSuccessMsg("¡Sesión iniciada con éxito!");
      } else {
        if (!formData.nombre.trim()) throw new Error("Por favor ingresa tu nombre completo.");
        if (!formData.nombreusuario.trim()) throw new Error("Por favor ingresa tu nombre de usuario.");

        await registrar({
          email: formData.correo,
          password: formData.password,
          nombre: formData.nombre.trim(),
          nombreusuario: formData.nombreusuario.trim().toLowerCase(),
          rol: formData.rol
        });
        setSuccessMsg("¡Cuenta creada exitosamente en HIKARI!");
      }
    } catch (err) {
      console.error(err);
      let mensaje = err.message || "Ocurrió un error inesperado.";
      if (
        err.code === "auth/invalid-credential" || 
        err.code === "auth/wrong-password" || 
        err.code === "auth/user-not-found"
      ) {
        mensaje = "Credenciales incorrectas. Verifica tu correo y contraseña.";
      } else if (err.code === "auth/email-already-in-use") {
        mensaje = "Este correo electrónico ya está registrado.";
      } else if (err.code === "auth/weak-password") {
        mensaje = "La contraseña debe tener al menos 6 caracteres.";
      } else if (err.code === "auth/invalid-email") {
        mensaje = "El formato de correo no es válido.";
      }
      setErrorMsg(mensaje);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    try {
      await iniciarSesionConGoogle();
      setSuccessMsg("¡Sesión iniciada con Google!");
    } catch (err) {
      console.error(err);
      if (err.code === "auth/popup-closed-by-user") {
        setErrorMsg("Se cerró la ventana de Google antes de completar el acceso.");
      } else if (err.code === "auth/operation-not-allowed") {
        setErrorMsg("Falta activar el proveedor Google en Firebase Console (Authentication → Sign-in method).");
      } else if (err.code === "auth/unauthorized-domain") {
        setErrorMsg("Este dominio aún no está autorizado en Firebase Authentication.");
      } else {
        setErrorMsg(err.message || "No se pudo iniciar sesión con Google.");
      }
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------------------------
  // RENDER PERFIL CUANDO ESTÁ AUTENTICADO
  // -------------------------------------------------------------------------
  if (currentUser) {
    return <UserProfilePage />;
  }

  // -------------------------------------------------------------------------
  // RENDER SPLIT SCREEN LOGIN / REGISTRO
  // -------------------------------------------------------------------------
  return (
    <div className="split-login-container">
      {/* Lado Izquierdo: Fondo Beige #f5f5dc con Logo Centrado */}
      <div className="split-left">
        <div className="left-logo-wrapper">
          <img src={logoImg} alt="HIKARI Logo" className="brand-logo-large" />
          <div className="left-asian-watermark">
            <span>光</span>
            <span>•</span>
            <span>히카리</span>
            <span>•</span>
            <span>HIKARI ECOSYSTEM</span>
          </div>
        </div>
      </div>

      {/* Lado Derecho: Fondo Oscuro #000000 con Formulario Centrado */}
      <div className="split-right">
        <div className="form-box">
          <h1 className="split-title">
            {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
          </h1>

          {/* Alertas */}
          {errorMsg && <div className="split-alert error">{errorMsg}</div>}
          {successMsg && <div className="split-alert success">{successMsg}</div>}

          {/* Acceso rápido 1-clic con cuenta de Google ya abierta */}
          <button
            type="button"
            className="split-google-btn"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
            </svg>
            <span>Continuar con Google</span>
          </button>

          <div className="split-divider">
            <span>o con tu correo</span>
          </div>

          <form className="split-form" onSubmit={handleSubmit}>
            {/* Campos exclusivos de Registro */}
            {!isLogin && (
              <>
                <div className="split-field-group">
                  <label className="split-label">
                    <span>Nombre Completo</span>
                    <span className="split-label-asian">氏名</span>
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    required
                    placeholder="Ingrese su nombre completo"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="split-input"
                  />
                </div>

                <div className="split-field-group">
                  <label className="split-label">
                    <span>Nombre de Usuario</span>
                    <span className="split-label-asian">ユーザー名</span>
                  </label>
                  <input
                    type="text"
                    name="nombreusuario"
                    required
                    placeholder="Ingrese su nombre de usuario"
                    value={formData.nombreusuario}
                    onChange={handleChange}
                    className="split-input"
                  />
                </div>
              </>
            )}

            {/* Usuario / Correo */}
            <div className="split-field-group">
              <label className="split-label">
                <span>{isLogin ? "Usuario o Correo" : "Correo Electrónico"}</span>
                <span className="split-label-asian">{isLogin ? "ユーザー" : "メール"}</span>
              </label>
              <input
                type="email"
                name="correo"
                required
                placeholder={isLogin ? "Ingrese su usuario o correo" : "correo@ejemplo.com"}
                value={formData.correo}
                onChange={handleChange}
                className="split-input"
              />
            </div>

            {/* Contraseña */}
            <div className="split-field-group">
              <label className="split-label">
                <span>Contraseña</span>
                <span className="split-label-asian">暗証番号</span>
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="split-input"
              />
            </div>

            {/* Botón Principal */}
            <button type="submit" className="split-submit-btn" disabled={loading}>
              {loading ? "Cargando..." : isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
            </button>
          </form>

          {/* Toggle entre Iniciar Sesión y Registro */}
          <div className="split-toggle-container">
            {isLogin ? (
              <>
                ¿No tienes una cuenta?
                <button
                  type="button"
                  className="split-toggle-btn"
                  onClick={() => { setIsLogin(false); setErrorMsg(""); }}
                >
                  Regístrate aquí
                </button>
              </>
            ) : (
              <>
                ¿Ya tienes una cuenta?
                <button
                  type="button"
                  className="split-toggle-btn"
                  onClick={() => { setIsLogin(true); setErrorMsg(""); }}
                >
                  Inicia sesión aquí
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
