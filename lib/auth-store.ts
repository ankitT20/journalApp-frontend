import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from './api';

interface AuthStore {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user?: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      login: (token: string, user?: User) =>
        set({
          token,
          user: user || null,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        }),
      setUser: (user: User) => set({ user }),
    }),
    {
      name: 'journal-auth-storage',
    }
  )
);