/**
 * Products Store (Zustand)
 *
 * Caching Strategy:
 * - Product details cached by ID to avoid refetching
 * - Categories fetched once and reused
 * - List results are always fresh (pagination/filter changes)
 */

import { create } from 'zustand';
import { Product } from '../types';
import { api } from '../services/api';

interface ProductsState {
  products: Product[];
  total: number;
  categories: string[];
  isLoading: boolean;
  error: string | null;
  productCache: Record<number, Product>;
  currentProduct: Product | null;
  fetchProducts: (limit?: number, skip?: number, query?: string, category?: string) => Promise<void>;
  fetchProductById: (id: number) => Promise<void>;
  fetchCategories: () => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  categories: [],
  isLoading: false,
  error: null,
  productCache: {},
  currentProduct: null,

  fetchProducts: async (limit = 10, skip = 0, query = '', category = '') => {
    set({ isLoading: true, error: null });
    try {
      let data;
      if (query) {
        data = await api.searchProducts(query, limit, skip);
      } else if (category) {
        data = await api.getProductsByCategory(category, limit, skip);
      } else {
        data = await api.getProducts(limit, skip);
      }
      const cache = { ...get().productCache };
      data.products.forEach((p: Product) => { cache[p.id] = p; });
      set({ products: data.products, total: data.total, isLoading: false, productCache: cache });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchProductById: async (id: number) => {
    const cached = get().productCache[id];
    if (cached) {
      set({ currentProduct: cached });
      return;
    }
    set({ isLoading: true, error: null });
    try {
      const product = await api.getProductById(id);
      set((state) => ({
        currentProduct: product,
        productCache: { ...state.productCache, [id]: product },
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return; // Already cached
    try {
      const cats = await api.getProductCategories();
      set({ categories: cats });
    } catch (err: any) {
      console.error('Failed to fetch categories', err);
    }
  },
}));
