/**
 * Auth Store (Zustand)
 *
 * Why Zustand over Redux?
 * - Zero boilerplate: No action creators, reducers, or middleware setup
 * - Built-in async support: Actions can be async without middleware like redux-thunk
 * - Lightweight: ~1KB vs Redux's ~7KB
 * - Simple API: Just functions that set state
 * - TypeScript-friendly: Excellent type inference out of the box
 */

import { create } from 'zustand';
import { AuthUser } from '../types';
import { api } from '../services/api';

// Synchronously read from localStorage at module load time
function getInitialAuth(): { user: AuthUser | null; token: string | null } {
  try {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');
    if (token && userStr) {
      return { user: JSON.parse(userStr), token };
    }
  } catch {
    // ignore
  }
  return { user: null, token: null };
}

const initial = getInitialAuth();

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: initial.user,
  token: initial.token,
  isLoading: false,
  error: null,

  login: async (username: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.login(username, password);
      const token = data.accessToken || data.token;
      const user: AuthUser = {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
        token,
      };
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(user));
      set({ user, token, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Login failed', isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    set({ user: null, token: null });
  },
}));
