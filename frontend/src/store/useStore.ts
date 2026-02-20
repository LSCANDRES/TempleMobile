import { create } from 'zustand';
import type { Product, Category, Sale, StockAlert, DashboardData } from '../types';
import api from '../api/axios';

interface AppState {
  // Data
  products: Product[];
  categories: Category[];
  sales: Sale[];
  stockAlerts: StockAlert[];
  dashboard: DashboardData | null;
  
  // Loading states
  loading: boolean;
  
  // Cart for POS
  cart: { product: Product; quantity: number }[];
  
  // Actions
  fetchProducts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchSales: () => Promise<void>;
  fetchStockAlerts: () => Promise<void>;
  fetchDashboard: () => Promise<void>;
  
  // Cart actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  products: [],
  categories: [],
  sales: [],
  stockAlerts: [],
  dashboard: null,
  loading: false,
  cart: [],

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/products?limit=100');
      set({ products: data.data || [] });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      set({ loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const { data } = await api.get('/categories');
      set({ categories: data.data });
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  },

  fetchSales: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/sales?limit=100');
      set({ sales: data.data || [] });
    } catch (error) {
      console.error('Error fetching sales:', error);
    } finally {
      set({ loading: false });
    }
  },

  fetchStockAlerts: async () => {
    try {
      const { data } = await api.get('/stock/alerts');
      set({ stockAlerts: data.data });
    } catch (error) {
      console.error('Error fetching stock alerts:', error);
    }
  },

  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/reports/dashboard');
      set({ dashboard: data.data });
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      set({ loading: false });
    }
  },

  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find(item => item.product.id === product.id);
    
    if (existing) {
      if (existing.quantity < product.stock) {
        set({
          cart: cart.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        });
      }
    } else {
      set({ cart: [...cart, { product, quantity: 1 }] });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.product.id !== productId) });
  },

  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({
      cart: get().cart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),
}));
