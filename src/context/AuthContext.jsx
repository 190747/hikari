import { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut 
} from "firebase/auth";
import { auth } from "../firebase/config";
import { crearUsuarioFirestore, obtenerUsuario, registrarAcceso, actualizarPerfilUsuario } from "../services/userService";

const AuthContext = createContext(null);

function withTimeout(promise, ms = 5000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))
  ]);
}

function buildFallbackProfile(user, rol = "cliente") {
  const email = user?.email || "";
  const baseName = user?.displayName || (email ? email.split("@")[0] : "Usuario HIKARI");
  return {
    id: user?.uid || "",
    nombre: baseName,
    nombreusuario: baseName.toLowerCase().replace(/[^a-z0-9._-]/g, "") || "hikari",
    correo: email,
    fotoURL: user?.photoURL || "",
    rol,
    estado: "activo",
    onboardingEstado: "pendiente"
  };
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const cargarOPrepararPerfil = async (user, rolPorDefecto = "cliente") => {
    if (!user) return null;
    try {
      let perfil = await withTimeout(obtenerUsuario(user.uid), 5000);
      if (!perfil) {
        const fallback = buildFallbackProfile(user, rolPorDefecto);
        perfil = await withTimeout(crearUsuarioFirestore(user.uid, fallback), 5000);
      } else {
        registrarAcceso(user.uid).catch(() => {});
      }
      return perfil;
    } catch (err) {
      console.warn("[AuthContext] Usando perfil local de respaldo:", err.message);
      return buildFallbackProfile(user, rolPorDefecto);
    }
  };

  useEffect(() => {
    const safetyTimer = setTimeout(() => setLoading(false), 4500);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const perfil = await cargarOPrepararPerfil(user);
        setUserProfile(perfil);
      } else {
        setUserProfile(null);
      }
      clearTimeout(safetyTimer);
      setLoading(false);
    });

    return () => {
      clearTimeout(safetyTimer);
      unsubscribe();
    };
  }, []);

  // Registrar nuevo usuario tanto en Authentication como en Firestore
  const registrar = async ({ email, password, nombre, nombreusuario, rol = "cliente" }) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    try {
      const nuevoPerfil = await withTimeout(
        crearUsuarioFirestore(cred.user.uid, {
          nombre,
          nombreusuario,
          correo: email,
          fotoURL: "",
          rol,
          estado: "activo",
          onboardingEstado: "pendiente"
        }),
        5000
      );
      setUserProfile(nuevoPerfil);
    } catch (err) {
      console.warn("[AuthContext] Perfil en Firestore diferido:", err.message);
      setUserProfile({
        ...buildFallbackProfile(cred.user, rol),
        nombre: nombre || cred.user.email,
        nombreusuario: nombreusuario || "hikari"
      });
    }
    return cred.user;
  };

  // Iniciar sesión con correo y contraseña
  const iniciarSesion = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const perfil = await cargarOPrepararPerfil(cred.user);
    setUserProfile(perfil);
    return cred.user;
  };

  // Iniciar sesión con Google (usa directamente la cuenta de Google abierta)
  const iniciarSesionConGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const cred = await signInWithPopup(auth, provider);
      const perfil = await cargarOPrepararPerfil(cred.user);
      setUserProfile(perfil);
      return cred.user;
    } catch (err) {
      if (err?.code === "auth/popup-blocked") {
        await signInWithRedirect(auth, provider);
        return null;
      }
      throw err;
    }
  };

  // Actualizar datos del perfil en Firestore y reflejar en el estado
  const actualizarPerfil = async (campos) => {
    if (!currentUser?.uid) return;
    setUserProfile((prev) => ({ ...prev, ...campos }));
    try {
      await actualizarPerfilUsuario(currentUser.uid, campos);
    } catch (err) {
      console.warn("[AuthContext] No se pudo sincronizar perfil en Firestore:", err.message);
    }
  };

  // Cerrar sesión
  const cerrarSesion = () => signOut(auth);

  const value = {
    currentUser,
    userProfile,
    loading,
    registrar,
    iniciarSesion,
    iniciarSesionConGoogle,
    actualizarPerfil,
    cerrarSesion
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
