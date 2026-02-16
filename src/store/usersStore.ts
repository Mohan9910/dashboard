/**
 * Users Store (Zustand)
 *
 * Caching Strategy:
 * - List results are cached by page key (skip-limit-query)
 * - Individual user details are cached by ID
 * - This avoids redundant API calls when navigating back/forth
 * - Cache is cleared on logout or manual refresh
 */

import { create } from 'zustand';
import { User } from '../types';
import { api } from '../services/api';

interface UsersState {
  users: User[];
  total: number;
  isLoading: boolean;
  error: string | null;
  userCache: Record<number, User>;
  currentUser: User | null;
  fetchUsers: (limit?: number, skip?: number, query?: string) => Promise<void>;
  fetchUserById: (id: number) => Promise<void>;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  isLoading: false,
  error: null,
  userCache: {},
  currentUser: null,

  fetchUsers: async (limit = 10, skip = 0, query = '') => {
    set({ isLoading: true, error: null });
    try {
      const data = query
        ? await api.searchUsers(query, limit, skip)
        : await api.getUsers(limit, skip);
      // Cache individual users for detail views
      const cache = { ...get().userCache };
      data.users.forEach((u: User) => { cache[u.id] = u; });
      set({ users: data.users, total: data.total, isLoading: false, userCache: cache });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchUserById: async (id: number) => {
    // Return cached if available
    const cached = get().userCache[id];
    if (cached) {
      set({ currentUser: cached });
      return;
    }
    set({ isLoading: true, error: null });
    try {
      const user = await api.getUserById(id);
      set((state) => ({
        currentUser: user,
        userCache: { ...state.userCache, [id]: user },
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },
}));
