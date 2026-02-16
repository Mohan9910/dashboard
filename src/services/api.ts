// ============================================
// API Service Layer
// Centralized API calls to DummyJSON backend
// ============================================

const BASE_URL = 'https://dummyjson.com';

export const api = {
  // ---- Auth ----
  login: async (username: string, password: string) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  },

  // ---- Users ----
  getUsers: async (limit = 10, skip = 0) => {
    const res = await fetch(`${BASE_URL}/users?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  },

  searchUsers: async (query: string, limit = 10, skip = 0) => {
    const res = await fetch(`${BASE_URL}/users/search?q=${query}&limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to search users');
    return res.json();
  },

  getUserById: async (id: number) => {
    const res = await fetch(`${BASE_URL}/users/${id}`);
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  // ---- Products ----
  getProducts: async (limit = 10, skip = 0) => {
    const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  searchProducts: async (query: string, limit = 10, skip = 0) => {
    const res = await fetch(`${BASE_URL}/products/search?q=${query}&limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to search products');
    return res.json();
  },

  getProductsByCategory: async (category: string, limit = 10, skip = 0) => {
    const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to fetch products by category');
    return res.json();
  },

  getProductCategories: async () => {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  getProductById: async (id: number) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
  },
};
