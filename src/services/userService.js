import { 
  doc, 
  getDoc, 
  getDocs,
  setDoc, 
  updateDoc, 
  deleteDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase/config";

export const COLECCION_USUARIOS = "usuarios";

export const ROLES_DISPONIBLES = ["cliente", "administrador", "superadmin"];
export const ESTADOS_DISPONIBLES = ["activo", "inactivo", "suspendido"];
export const ESTADOS_ONBOARDING = ["pendiente", "completado"];

/**
 * Crea o inicializa el documento de un usuario en la colección 'usuarios'
 * asegurando la estructura exacta requerida.
 */
export async function crearUsuarioFirestore(uid, datos = {}) {
  if (!uid) throw new Error("Se requiere un UID válido.");

  const docRef = doc(db, COLECCION_USUARIOS, uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    const nuevoUsuario = {
      nombre: datos.nombre || "",
      nombreusuario: datos.nombreusuario || "",
      correo: datos.correo || "",
      fotoURL: datos.fotoURL || "",
      rol: ROLES_DISPONIBLES.includes(datos.rol) ? datos.rol : "cliente",
      estado: datos.estado || "activo",
      onboardingEstado: datos.onboardingEstado || "pendiente",
      fechaRegistro: serverTimestamp(),
      ultimoAcceso: serverTimestamp()
    };

    await setDoc(docRef, nuevoUsuario);
    return { id: uid, ...nuevoUsuario };
  } else {
    // Si ya existe, actualizamos su último acceso
    await updateDoc(docRef, {
      ultimoAcceso: serverTimestamp()
    });
    return { id: uid, ...docSnap.data() };
  }
}

/**
 * Obtiene los datos del perfil de un usuario por su UID
 */
export async function obtenerUsuario(uid) {
  if (!uid) return null;
  const docRef = doc(db, COLECCION_USUARIOS, uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}

/**
 * Actualiza la fecha y hora de último acceso
 */
export async function registrarAcceso(uid) {
  if (!uid) return;
  const docRef = doc(db, COLECCION_USUARIOS, uid);
  await updateDoc(docRef, {
    ultimoAcceso: serverTimestamp()
  });
}

/**
 * Actualiza campos específicos del perfil
 */
export async function actualizarPerfilUsuario(uid, campos) {
  if (!uid) throw new Error("UID no proporcionado");
  const docRef = doc(db, COLECCION_USUARIOS, uid);
  await updateDoc(docRef, {
    ...campos,
    ultimoAcceso: serverTimestamp()
  });
}

/**
 * Obtiene todos los usuarios una sola vez (Snapshot único)
 */
export async function obtenerTodosLosUsuarios() {
  const colRef = collection(db, COLECCION_USUARIOS);
  const q = query(colRef, orderBy("fechaRegistro", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));
}

/**
 * Suscripción en tiempo real a la colección de usuarios
 */
export function suscribirTodosLosUsuarios(callback, onError) {
  const colRef = collection(db, COLECCION_USUARIOS);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const lista = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }));
      callback(lista);
    },
    (err) => {
      console.error("Error en tiempo real al suscribir usuarios:", err);
      if (onError) onError(err);
    }
  );
}

/**
 * Actualiza el rol de un usuario
 */
export async function cambiarRolUsuario(uid, nuevoRol) {
  if (!ROLES_DISPONIBLES.includes(nuevoRol)) {
    throw new Error(`Rol inválido: ${nuevoRol}`);
  }
  return actualizarPerfilUsuario(uid, { rol: nuevoRol });
}

/**
 * Actualiza el estado de la cuenta (activo, inactivo, suspendido)
 */
export async function cambiarEstadoUsuario(uid, nuevoEstado) {
  if (!ESTADOS_DISPONIBLES.includes(nuevoEstado)) {
    throw new Error(`Estado inválido: ${nuevoEstado}`);
  }
  return actualizarPerfilUsuario(uid, { estado: nuevoEstado });
}

/**
 * Actualiza el estado del onboarding
 */
export async function cambiarOnboardingUsuario(uid, nuevoOnboarding) {
  if (!ESTADOS_ONBOARDING.includes(nuevoOnboarding)) {
    throw new Error(`Estado onboarding inválido: ${nuevoOnboarding}`);
  }
  return actualizarPerfilUsuario(uid, { onboardingEstado: nuevoOnboarding });
}

/**
 * Elimina un usuario de la colección de Firestore
 */
export async function eliminarUsuarioFirestore(uid) {
  if (!uid) throw new Error("UID inválido");
  const docRef = doc(db, COLECCION_USUARIOS, uid);
  await deleteDoc(docRef);
}

/**
 * Crea un usuario directamente desde el panel de Superusuario
 */
export async function crearUsuarioDesdeSuperadmin(datos) {
  const customId = datos.uid || `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const docRef = doc(db, COLECCION_USUARIOS, customId);
  
  const nuevoDoc = {
    nombre: datos.nombre || "",
    nombreusuario: (datos.nombreusuario || "").toLowerCase(),
    correo: datos.correo || "",
    fotoURL: datos.fotoURL || "",
    rol: ROLES_DISPONIBLES.includes(datos.rol) ? datos.rol : "cliente",
    estado: ESTADOS_DISPONIBLES.includes(datos.estado) ? datos.estado : "activo",
    onboardingEstado: ESTADOS_ONBOARDING.includes(datos.onboardingEstado) ? datos.onboardingEstado : "pendiente",
    fechaRegistro: serverTimestamp(),
    ultimoAcceso: serverTimestamp()
  };

  await setDoc(docRef, nuevoDoc);
  return { id: customId, ...nuevoDoc };
}

