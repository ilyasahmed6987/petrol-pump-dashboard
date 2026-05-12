import { create } from 'zustand';
import { User, UserRole } from '../types';

interface AppState {
  user: User | null;
  mode: 'light' | 'dark';
  isLoading: boolean;
  setUser: (user: User | null) => void;
  toggleMode: () => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null, // Initial user is null
  mode: 'light',
  isLoading: false,
  setUser: (user) => set({ user }),
  toggleMode: () => set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
  setLoading: (loading) => set({ isLoading: loading }),
  logout: () => set({ user: null }),
}));
