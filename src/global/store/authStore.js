import { create } from "zustand";

// Crear el estado global con Zustand
const useAuthStore = create((set) => ({
  user: null, // Estado inicial (sin usuario)
  setToken: (token) =>
    set((state) => ({
      user: state.user ? { ...state.user, token } : null,
    })),
  login: (userData) => set({ user: userData }), // Guardar usuario en el store
  logout: () => set({ user: null }), // Borrar usuario
}));

export default useAuthStore;
