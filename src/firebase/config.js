import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBb4YcxoHlmJT6_-yJ2HvntJTFsEGQRI4U",
  authDomain: "hikari-e215e.firebaseapp.com",
  projectId: "hikari-e215e",
  storageBucket: "hikari-e215e.firebasestorage.app",
  messagingSenderId: "960167766465",
  appId: "1:960167766465:web:457ce6970205c1d75e6740"
};

// Inicializar Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
