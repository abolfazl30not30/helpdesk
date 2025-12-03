import { create } from 'zustand';

import type { UserProfile } from '@/src/types/types';

type AuthState = {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));

