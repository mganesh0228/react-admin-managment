import { api } from "./index";
import type { AppUser } from "../types";

/**
 * Users CRUD to sync with json-server.
 * In a production app you would handle auth server-side; here it's just simulation.
 */

export const fetchUsers = async () => {
  const res = await api.get<AppUser[]>("/users");
  return res.data;
};

export const fetchUserByUid = async (uid: string) => {
  const res = await api.get<AppUser[]>(`/users`, { params: { uid } });
  return res.data[0] as AppUser | undefined;
};

export const createOrUpdateUser = async (user: AppUser) => {
  // Try to find existing user by uid
  const existing = await fetchUserByUid(user.uid);
  if (existing) {
    const res = await api.patch(`/users/${(existing as any).id}`, user);
    return res.data;
  } else {
    const res = await api.post("/users", user);
    return res.data;
  }
};
