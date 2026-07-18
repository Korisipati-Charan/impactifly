import { create } from "zustand";

const STORAGE_KEY = "impactifly-auth";

function readStoredAuth() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export const useAuthStore = create((set) => ({
  ...readStoredAuth(),
  setSession: (session) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    set(session);
  },
  signOut: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ token: null, name: null, email: null, role: null });
  }
}));
