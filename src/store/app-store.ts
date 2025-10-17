import { create } from 'zustand';
import type { 
  DashboardMetrics, 
  DailySalesRecord, 
  MoneyCollection,
  Product,
  Shop,
  Subscription 
} from '@/types';

// UI Store for managing UI state
interface UIState {
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
  modals: {
    isOpen: boolean;
    component: React.ComponentType | null;
    props?: any;
  };
  toasts: Toast[];
  
  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  openModal: (component: React.ComponentType, props?: any) => void;
  closeModal: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface Toast {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  duration?: number;
}

export const useUIStore = create<UIState>((set, get) => ({
  sidebarCollapsed: false,
  theme: 'light',
  notifications: [],
  modals: {
    isOpen: false,
    component: null,
    props: undefined,
  },
  toasts: [],

  toggleSidebar: () => {
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  },

  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  setTheme: (theme) => {
    set({ theme });
  },

  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    set((state) => ({ 
      notifications: [newNotification, ...state.notifications] 
    }));
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },

  openModal: (component, props) => {
    set({
      modals: {
        isOpen: true,
        component,
        props,
      }
    });
  },

  closeModal: () => {
    set({
      modals: {
        isOpen: false,
        component: null,
        props: undefined,
      }
    });
  },

  addToast: (toast) => {
    const newToast: Toast = {
      ...toast,
      id: Date.now().toString(),
      duration: toast.duration || 5000,
    };
    set((state) => ({ 
      toasts: [...state.toasts, newToast] 
    }));

    // Auto remove toast after duration
    if (newToast.duration > 0) {
      setTimeout(() => {
        get().removeToast(newToast.id);
      }, newToast.duration);
    }
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter(t => t.id !== id)
    }));
  },
}));

// Dashboard Store
interface DashboardState {
  metrics: DashboardMetrics | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setMetrics: (metrics: DashboardMetrics) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  metrics: null,
  loading: false,
  error: null,

  setMetrics: (metrics) => {
    set({ metrics, error: null });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));

// Sales Store
interface SalesState {
  dailySales: DailySalesRecord[];
  pendingApprovals: DailySalesRecord[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setDailySales: (sales: DailySalesRecord[]) => void;
  addDailySales: (sale: DailySalesRecord) => void;
  updateDailySales: (id: string, updates: Partial<DailySalesRecord>) => void;
  setPendingApprovals: (approvals: DailySalesRecord[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useSalesStore = create<SalesState>((set, get) => ({
  dailySales: [],
  pendingApprovals: [],
  loading: false,
  error: null,

  setDailySales: (sales) => {
    set({ dailySales: sales, error: null });
  },

  addDailySales: (sale) => {
    set((state) => ({ 
      dailySales: [sale, ...state.dailySales] 
    }));
  },

  updateDailySales: (id, updates) => {
    set((state) => ({
      dailySales: state.dailySales.map(sale => 
        sale.id === id ? { ...sale, ...updates } : sale
      ),
      pendingApprovals: state.pendingApprovals.map(sale => 
        sale.id === id ? { ...sale, ...updates } : sale
      ),
    }));
  },

  setPendingApprovals: (approvals) => {
    set({ pendingApprovals: approvals });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));

// Finance Store
interface FinanceState {
  moneyCollections: MoneyCollection[];
  pendingCollections: MoneyCollection[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setMoneyCollections: (collections: MoneyCollection[]) => void;
  addMoneyCollection: (collection: MoneyCollection) => void;
  updateMoneyCollection: (id: string, updates: Partial<MoneyCollection>) => void;
  setPendingCollections: (collections: MoneyCollection[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useFinanceStore = create<FinanceState>((set, get) => ({
  moneyCollections: [],
  pendingCollections: [],
  loading: false,
  error: null,

  setMoneyCollections: (collections) => {
    set({ moneyCollections: collections, error: null });
  },

  addMoneyCollection: (collection) => {
    set((state) => ({ 
      moneyCollections: [collection, ...state.moneyCollections] 
    }));
  },

  updateMoneyCollection: (id, updates) => {
    set((state) => ({
      moneyCollections: state.moneyCollections.map(collection => 
        collection.id === id ? { ...collection, ...updates } : collection
      ),
      pendingCollections: state.pendingCollections.map(collection => 
        collection.id === id ? { ...collection, ...updates } : collection
      ),
    }));
  },

  setPendingCollections: (collections) => {
    set({ pendingCollections: collections });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));

// Inventory Store
interface InventoryState {
  products: Product[];
  shops: Shop[];
  selectedShop: Shop | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  setShops: (shops: Shop[]) => void;
  setSelectedShop: (shop: Shop | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  products: [],
  shops: [],
  selectedShop: null,
  loading: false,
  error: null,

  setProducts: (products) => {
    set({ products, error: null });
  },

  addProduct: (product) => {
    set((state) => ({ 
      products: [product, ...state.products] 
    }));
  },

  updateProduct: (id, updates) => {
    set((state) => ({
      products: state.products.map(product => 
        product.id === id ? { ...product, ...updates } : product
      ),
    }));
  },

  setShops: (shops) => {
    set({ shops });
  },

  setSelectedShop: (shop) => {
    set({ selectedShop: shop });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));

// SaaS Store
interface SaaSState {
  subscription: Subscription | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setSubscription: (subscription: Subscription | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useSaaSStore = create<SaaSState>((set) => ({
  subscription: null,
  loading: false,
  error: null,

  setSubscription: (subscription) => {
    set({ subscription, error: null });
  },

  setLoading: (loading) => {
    set({ loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));