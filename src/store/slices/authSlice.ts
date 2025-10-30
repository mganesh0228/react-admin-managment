import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { AppUser } from "../../types";
import { createOrUpdateUser } from "../../api/users";

/**
 * When user logs in via Firebase, call createOrUpdateUser to persist in json-server
 * We store a local copy in Redux for quick access.
 */

export type AuthState = {
  user: AppUser | null;
  loading: boolean;
  error?: string | null;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const syncUser = createAsyncThunk("auth/syncUser", async (user: AppUser) => {
  const res = await createOrUpdateUser(user);
  return res as AppUser;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(syncUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(syncUser.fulfilled, (state, action: PayloadAction<AppUser>) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(syncUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to sync user";
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
