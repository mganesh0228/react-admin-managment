import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../services/firebase";

/**
 * Simple hook to expose current firebase user (or null).
 * Note: We keep it minimal; we'll later dispatch to Redux authSlice.
 */
export default function useAuth() {
  const [user, setUser] = useState<User | null | undefined>(undefined); // undefined while loading

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  return { user, isLoading: user === undefined };
}
