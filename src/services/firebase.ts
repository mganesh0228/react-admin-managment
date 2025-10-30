import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import type { User } from "firebase/auth";

/**
 * Replace the values in .env with your Firebase config.
 * Keep file: firebase-config.example.env as a template.
 *
 * Use Vite env vars starting with VITE_*
 */
const firebaseConfig = {
  apiKey: "AIzaSyAztzOc0K8u0rsxGkcHe6-TvymYjlSYGao",
  authDomain: "react-admin-product-mganesh.firebaseapp.com",
  projectId: "react-admin-product-mganesh",
  storageBucket: "react-admin-product-mganesh.firebasestorage.app",
  messagingSenderId: "728910392039",
  appId: "1:728910392039:web:a5b6f5a2e0823d70e7d042",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = async (): Promise<User> => {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  return user;
};

export const signOutUser = async () => {
  await signOut(auth);
};

export { auth };
