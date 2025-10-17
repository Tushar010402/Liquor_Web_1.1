// API Configuration for LiquorPro Backend Integration
import Cookies from 'js-cookie';

// API Base URLs for different services (matching Go backend)
export const API_CONFIG = {
  GATEWAY: process.env.NEXT_PUBLIC_API_GATEWAY || 'http://localhost:8090',
  AUTH: process.env.NEXT_PUBLIC_AUTH_SERVICE || 'http://localhost:8091',
  SALES: process.env.NEXT_PUBLIC_SALES_SERVICE || 'http://localhost:8092',
  INVENTORY: process.env.NEXT_PUBLIC_INVENTORY_SERVICE || 'http://localhost:8093',
  FINANCE: process.env.NEXT_PUBLIC_FINANCE_SERVICE || 'http://localhost:8094',
  SAAS: process.env.NEXT_PUBLIC_SAAS_SERVICE || 'http://localhost:8095',
} as const;

// API Response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}

// HTTP Methods
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// Request options
interface RequestOptions extends Omit<RequestInit, 'method' | 'body'> {
  requireAuth?: boolean;
  service?: keyof typeof API_CONFIG;
}

// Token management
class TokenManager {
  private static readonly TOKEN_KEY = 'liquorpro_token';
  private static readonly REFRESH_TOKEN_KEY = 'liquorpro_refresh_token';
  private static readonly USER_KEY = 'liquorpro_user';

  static setTokens(token: string, refreshToken?: string) {
    Cookies.set(this.TOKEN_KEY, token, { 
      expires: 1, // 1 day
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });
    if (refreshToken) {
      Cookies.set(this.REFRESH_TOKEN_KEY, refreshToken, { 
        expires: 7, // 7 days
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
      });
    }
  }

  static getToken(): string | null {
    return Cookies.get(this.TOKEN_KEY) || null;
  }

  static getRefreshToken(): string | null {
    return Cookies.get(this.REFRESH_TOKEN_KEY) || null;
  }

  static clearTokens() {
    Cookies.remove(this.TOKEN_KEY);
    Cookies.remove(this.REFRESH_TOKEN_KEY);
    Cookies.remove(this.USER_KEY);
  }

  static setUser(user: any) {
    Cookies.set(this.USER_KEY, JSON.stringify(user), { 
      expires: 1,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });
  }

  static getUser(): any | null {
    const user = Cookies.get(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }
}

// API Client class
class ApiClient {
  private async request<T = any>(
    method: HttpMethod,
    endpoint: string,
    body?: any,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      requireAuth = true,
      service = 'GATEWAY',
      headers: customHeaders = {},
      ...restOptions
    } = options;

    // Build URL
    const baseUrl = API_CONFIG[service];
    const url = endpoint.startsWith('/') ? `${baseUrl}${endpoint}` : `${baseUrl}/${endpoint}`;

    // Build headers
    const headers: any = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    // Add authentication if required
    if (requireAuth) {
      const token = TokenManager.getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      } else {
        throw new Error('No authentication token available');
      }
    }

    // Add tenant ID if available
    const user = TokenManager.getUser();
    if (user?.tenant_id) {
      headers['X-Tenant-ID'] = user.tenant_id;
    }

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        ...restOptions,
      });

      // Handle token refresh for 401 errors
      if (response.status === 401 && requireAuth) {
        const refreshed = await this.refreshToken();
        if (refreshed) {
          // Retry the original request with new token
          return this.request(method, endpoint, body, options);
        } else {
          // Redirect to login
          TokenManager.clearTokens();
          if (typeof window !== 'undefined') {
            window.location.href = '/app/auth/login';
          }
          throw new Error('Authentication expired');
        }
      }

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || data.error || 'Request failed',
          errors: data.errors,
        };
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      console.error(`API Error (${method} ${url}):`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  private async refreshToken(): Promise<boolean> {
    const refreshToken = TokenManager.getRefreshToken();
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${API_CONFIG.GATEWAY}/api/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        TokenManager.setTokens(data.token, data.refresh_token);
        return true;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    return false;
  }

  // HTTP methods
  async get<T = any>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('GET', endpoint, undefined, options);
  }

  async post<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('POST', endpoint, body, options);
  }

  async put<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', endpoint, body, options);
  }

  async patch<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, body, options);
  }

  async delete<T = any>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint, undefined, options);
  }

  // Authentication methods
  async login(credentials: { username: string; password: string }): Promise<ApiResponse<any>> {
    const response = await this.post('/api/auth/login', credentials, { 
      requireAuth: false,
      service: 'GATEWAY' 
    });

    if (response.success && response.data) {
      TokenManager.setTokens(response.data.token, response.data.refresh_token);
      TokenManager.setUser(response.data.user);
    }

    return response;
  }

  async sendOtp(phone: string): Promise<ApiResponse<any>> {
    return this.post('/api/auth/send-otp', { mobile: phone }, { 
      requireAuth: false,
      service: 'GATEWAY' 
    });
  }

  async verifyOtp(phone: string, otp: string): Promise<ApiResponse<any>> {
    const response = await this.post('/api/auth/verify-otp', { mobile: phone, otp }, { 
      requireAuth: false,
      service: 'GATEWAY' 
    });

    if (response.success && response.data && response.data.token) {
      TokenManager.setTokens(response.data.token, response.data.refresh_token);
      TokenManager.setUser(response.data.user);
    }

    return response;
  }

  async logout(): Promise<void> {
    try {
      await this.post('/api/auth/logout', {}, { service: 'GATEWAY' });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      TokenManager.clearTokens();
      if (typeof window !== 'undefined') {
        window.location.href = '/app/auth/login';
      }
    }
  }

  async register(data: any): Promise<ApiResponse<any>> {
    const response = await this.post('/api/auth/register', data, { 
      requireAuth: false,
      service: 'GATEWAY' 
    });

    if (response.success && response.data) {
      TokenManager.setTokens(response.data.token, response.data.refresh_token);
      TokenManager.setUser(response.data.user);
    }

    return response;
  }

  async getProfile(): Promise<ApiResponse<any>> {
    return this.get('/api/auth/profile', { service: 'GATEWAY' });
  }
}

// Export singleton instance
export const api = new ApiClient();
export { TokenManager };

// Utility functions for common API calls
export const apiUtils = {
  // Auth endpoints
  auth: {
    login: (credentials: { username: string; password: string }) => api.login(credentials),
    sendOtp: (phone: string) => api.sendOtp(phone),
    verifyOtp: (phone: string, otp: string) => api.verifyOtp(phone, otp),
    logout: () => api.logout(),
    register: (data: any) => api.register(data),
    getProfile: () => api.getProfile(),
  },

  // Sales endpoints (using Gateway routes for proper proxy)
  sales: {
    // Daily Sales (critical for bulk entry workflow)
    getDailySales: (params?: any) => api.get('/api/sales/daily-records', { ...params, service: 'GATEWAY' }),
    createDailySales: (data: any) => api.post('/api/sales/daily-records', data, { service: 'GATEWAY' }),
    getDailySaleById: (id: string) => api.get(`/api/sales/daily-records/${id}`, { service: 'GATEWAY' }),
    updateDailySales: (id: string, data: any) => api.put(`/api/sales/daily-records/${id}`, data, { service: 'GATEWAY' }),
    deleteDailySales: (id: string) => api.delete(`/api/sales/daily-records/${id}`, { service: 'GATEWAY' }),
    approveDailySales: (id: string) => api.post(`/api/sales/daily-records/${id}/approve`, {}, { service: 'GATEWAY' }),
    rejectDailySales: (id: string, reason?: string) => api.post(`/api/sales/daily-records/${id}/reject`, { reason }, { service: 'GATEWAY' }),
    
    // Individual Sales
    getSales: (params?: any) => api.get('/api/sales/sales', { ...params, service: 'GATEWAY' }),
    createSale: (data: any) => api.post('/api/sales/sales', data, { service: 'GATEWAY' }),
    getSaleById: (id: string) => api.get(`/api/sales/sales/${id}`, { service: 'GATEWAY' }),
    updateSale: (id: string, data: any) => api.put(`/api/sales/sales/${id}`, data, { service: 'GATEWAY' }),
    deleteSale: (id: string) => api.delete(`/api/sales/sales/${id}`, { service: 'GATEWAY' }),
    approveSale: (id: string) => api.post(`/api/sales/sales/${id}/approve`, {}, { service: 'GATEWAY' }),
    rejectSale: (id: string, reason?: string) => api.post(`/api/sales/sales/${id}/reject`, { reason }, { service: 'GATEWAY' }),
    
    // Sale Returns
    getReturns: (params?: any) => api.get('/api/sales/returns', { ...params, service: 'GATEWAY' }),
    createReturn: (data: any) => api.post('/api/sales/returns', data, { service: 'GATEWAY' }),
    getReturnById: (id: string) => api.get(`/api/sales/returns/${id}`, { service: 'GATEWAY' }),
    approveReturn: (id: string) => api.post(`/api/sales/returns/${id}/approve`, {}, { service: 'GATEWAY' }),
    rejectReturn: (id: string, reason?: string) => api.post(`/api/sales/returns/${id}/reject`, { reason }, { service: 'GATEWAY' }),
    
    // Pending items
    getPendingSales: () => api.get('/api/sales/pending', { service: 'GATEWAY' }),
    getPendingReturns: () => api.get('/api/sales/returns/pending', { service: 'GATEWAY' }),
    
    // Reports and summaries
    getSummaries: () => api.get('/api/sales/summaries', { service: 'GATEWAY' }),
    getDashboard: () => api.get('/api/sales/dashboard', { service: 'GATEWAY' }),
    getUncollectedSales: () => api.get('/api/sales/uncollected', { service: 'GATEWAY' }),
    
    // OCR and Image Processing (placeholder endpoints)
    uploadImage: (data: any) => api.post('/api/sales/images/upload', data, { service: 'GATEWAY' }),
    processImage: (data: any) => api.post('/api/sales/images/process', data, { service: 'GATEWAY' }),
    getImage: (id: string) => api.get(`/api/sales/images/${id}`, { service: 'GATEWAY' }),
    getImages: (params?: any) => api.get('/api/sales/images', { ...params, service: 'GATEWAY' }),
  },

  // Inventory endpoints (using Gateway routes for proper proxy)
  inventory: {
    // Products
    getProducts: (params?: any) => api.get('/api/inventory/products', { ...params, service: 'GATEWAY' }),
    createProduct: (data: any) => api.post('/api/inventory/products', data, { service: 'GATEWAY' }),
    getProduct: (id: string) => api.get(`/api/inventory/products/${id}`, { service: 'GATEWAY' }),
    updateProduct: (id: string, data: any) => api.put(`/api/inventory/products/${id}`, data, { service: 'GATEWAY' }),
    deleteProduct: (id: string) => api.delete(`/api/inventory/products/${id}`, { service: 'GATEWAY' }),
    
    // Categories
    getCategories: (params?: any) => api.get('/api/inventory/categories', { ...params, service: 'GATEWAY' }),
    createCategory: (data: any) => api.post('/api/inventory/categories', data, { service: 'GATEWAY' }),
    getCategory: (id: string) => api.get(`/api/inventory/categories/${id}`, { service: 'GATEWAY' }),
    updateCategory: (id: string, data: any) => api.put(`/api/inventory/categories/${id}`, data, { service: 'GATEWAY' }),
    deleteCategory: (id: string) => api.delete(`/api/inventory/categories/${id}`, { service: 'GATEWAY' }),
    
    // Brands
    getBrands: (params?: any) => api.get('/api/inventory/brands', { ...params, service: 'GATEWAY' }),
    createBrand: (data: any) => api.post('/api/inventory/brands', data, { service: 'GATEWAY' }),
    getBrand: (id: string) => api.get(`/api/inventory/brands/${id}`, { service: 'GATEWAY' }),
    updateBrand: (id: string, data: any) => api.put(`/api/inventory/brands/${id}`, data, { service: 'GATEWAY' }),
    deleteBrand: (id: string) => api.delete(`/api/inventory/brands/${id}`, { service: 'GATEWAY' }),
    
    // Brand Pricing
    getBrandPricing: (params?: any) => api.get('/api/inventory/brand-pricing', { ...params, service: 'GATEWAY' }),
    createBrandPricing: (data: any) => api.post('/api/inventory/brand-pricing', data, { service: 'GATEWAY' }),
    getBrandPricingById: (id: string) => api.get(`/api/inventory/brand-pricing/${id}`, { service: 'GATEWAY' }),
    updateBrandPricing: (id: string, data: any) => api.put(`/api/inventory/brand-pricing/${id}`, data, { service: 'GATEWAY' }),
    deleteBrandPricing: (id: string) => api.delete(`/api/inventory/brand-pricing/${id}`, { service: 'GATEWAY' }),
    
    // Stock Management
    getStock: (params?: any) => api.get('/api/inventory/stock', { ...params, service: 'GATEWAY' }),
    getStockById: (id: string) => api.get(`/api/inventory/stock/${id}`, { service: 'GATEWAY' }),
    adjustStock: (data: any) => api.post('/api/inventory/stock/adjust', data, { service: 'GATEWAY' }),
    getStockHistory: (id: string) => api.get(`/api/inventory/stock/history/${id}`, { service: 'GATEWAY' }),
    
    // Stock Purchases
    getPurchases: (params?: any) => api.get('/api/inventory/purchases', { ...params, service: 'GATEWAY' }),
    createPurchase: (data: any) => api.post('/api/inventory/purchases', data, { service: 'GATEWAY' }),
    getPurchase: (id: string) => api.get(`/api/inventory/purchases/${id}`, { service: 'GATEWAY' }),
    updatePurchase: (id: string, data: any) => api.put(`/api/inventory/purchases/${id}`, data, { service: 'GATEWAY' }),
    receivePurchase: (id: string, data: any) => api.post(`/api/inventory/purchases/${id}/receive`, data, { service: 'GATEWAY' }),
    
    // Stock Transfers
    getTransfers: (params?: any) => api.get('/api/inventory/transfers', { ...params, service: 'GATEWAY' }),
    createTransfer: (data: any) => api.post('/api/inventory/transfers', data, { service: 'GATEWAY' }),
    getTransfer: (id: string) => api.get(`/api/inventory/transfers/${id}`, { service: 'GATEWAY' }),
    approveTransfer: (id: string) => api.post(`/api/inventory/transfers/${id}/approve`, {}, { service: 'GATEWAY' }),
  },

  // Finance endpoints (using Gateway routes for proper proxy)
  finance: {
    // Vendors
    getVendors: (params?: any) => api.get('/api/finance/vendors', { ...params, service: 'GATEWAY' }),
    createVendor: (data: any) => api.post('/api/finance/vendors', data, { service: 'GATEWAY' }),
    getVendor: (id: string) => api.get(`/api/finance/vendors/${id}`, { service: 'GATEWAY' }),
    updateVendor: (id: string, data: any) => api.put(`/api/finance/vendors/${id}`, data, { service: 'GATEWAY' }),
    deleteVendor: (id: string) => api.delete(`/api/finance/vendors/${id}`, { service: 'GATEWAY' }),
    
    // Bank Accounts
    getBankAccounts: (params?: any) => api.get('/api/finance/bank-accounts', { ...params, service: 'GATEWAY' }),
    createBankAccount: (data: any) => api.post('/api/finance/bank-accounts', data, { service: 'GATEWAY' }),
    getBankAccount: (id: string) => api.get(`/api/finance/bank-accounts/${id}`, { service: 'GATEWAY' }),
    updateBankAccount: (id: string, data: any) => api.put(`/api/finance/bank-accounts/${id}`, data, { service: 'GATEWAY' }),
    deleteBankAccount: (id: string) => api.delete(`/api/finance/bank-accounts/${id}`, { service: 'GATEWAY' }),
    
    // Expenses
    getExpenses: (params?: any) => api.get('/api/finance/expenses', { ...params, service: 'GATEWAY' }),
    createExpense: (data: any) => api.post('/api/finance/expenses', data, { service: 'GATEWAY' }),
    getExpense: (id: string) => api.get(`/api/finance/expenses/${id}`, { service: 'GATEWAY' }),
    updateExpense: (id: string, data: any) => api.put(`/api/finance/expenses/${id}`, data, { service: 'GATEWAY' }),
    approveExpense: (id: string) => api.post(`/api/finance/expenses/${id}/approve`, {}, { service: 'GATEWAY' }),
    
    // Executive Finance
    getExecutiveFinance: (params?: any) => api.get('/api/finance/executive-finance', { ...params, service: 'GATEWAY' }),
    createExecutiveFinance: (data: any) => api.post('/api/finance/executive-finance', data, { service: 'GATEWAY' }),
    getExecutiveFinanceById: (id: string) => api.get(`/api/finance/executive-finance/${id}`, { service: 'GATEWAY' }),
    approveExecutiveFinance: (id: string) => api.post(`/api/finance/executive-finance/${id}/approve`, {}, { service: 'GATEWAY' }),
    
    // Money Collection (15-minute deadline critical business logic)
    getMoneyCollections: (params?: any) => api.get('/api/finance/money-collection', { ...params, service: 'GATEWAY' }),
    createMoneyCollection: (data: any) => api.post('/api/finance/money-collection', data, { service: 'GATEWAY' }),
    getMoneyCollection: (id: string) => api.get(`/api/finance/money-collection/${id}`, { service: 'GATEWAY' }),
    approveMoneyCollection: (id: string) => api.post(`/api/finance/money-collection/${id}/approve`, {}, { service: 'GATEWAY' }),
    rejectMoneyCollection: (id: string, reason?: string) => api.post(`/api/finance/money-collection/${id}/reject`, { reason }, { service: 'GATEWAY' }),
    
    // Bank Deposits
    getBankDeposits: (params?: any) => api.get('/api/finance/bank-deposits', { ...params, service: 'GATEWAY' }),
    createBankDeposit: (data: any) => api.post('/api/finance/bank-deposits', data, { service: 'GATEWAY' }),
    approveBankDeposit: (id: string) => api.post(`/api/finance/bank-deposits/${id}/approve`, {}, { service: 'GATEWAY' }),
    
    // Stock Verification
    getStockVerification: (params?: any) => api.get('/api/finance/stock-verification', { ...params, service: 'GATEWAY' }),
    createStockVerification: (data: any) => api.post('/api/finance/stock-verification', data, { service: 'GATEWAY' }),
    approveStockVerification: (id: string) => api.post(`/api/finance/stock-verification/${id}/approve`, {}, { service: 'GATEWAY' }),
    
    // Reports
    getProfitLossReport: (params?: any) => api.get('/api/finance/reports/profit-loss', { ...params, service: 'GATEWAY' }),
    getBalanceSheetReport: (params?: any) => api.get('/api/finance/reports/balance-sheet', { ...params, service: 'GATEWAY' }),
    getCashFlowReport: (params?: any) => api.get('/api/finance/reports/cash-flow', { ...params, service: 'GATEWAY' }),
  },

  // SaaS endpoints (direct calls to SaaS service)
  saas: {
    getSubscription: () => api.get('/api/subscriptions', { service: 'SAAS' }),
    getSubscriptions: () => api.get('/api/subscriptions/all', { service: 'SAAS' }),
    getSystemMetrics: () => api.get('/api/system/metrics', { service: 'SAAS' }),
    getTenants: (params?: any) => api.get('/api/tenants', { ...params, service: 'SAAS' }),
    getPlans: () => api.get('/api/plans', { requireAuth: false, service: 'SAAS' }),
    createSubscription: (data: any) => api.post('/api/subscriptions', data, { service: 'SAAS' }),
    getAnalytics: () => api.get('/api/admin/analytics/dashboard', { service: 'SAAS' }),
  },

  // Admin endpoints (tenant and user management)
  admin: {
    // Tenant Management
    getTenants: (params?: any) => api.get('/api/admin/tenants', { ...params, service: 'GATEWAY' }),
    createTenant: (data: any) => api.post('/api/admin/tenants', data, { service: 'GATEWAY' }),
    getTenant: (id: string) => api.get(`/api/admin/tenants/${id}`, { service: 'GATEWAY' }),
    updateTenant: (id: string, data: any) => api.put(`/api/admin/tenants/${id}`, data, { service: 'GATEWAY' }),
    
    // Shop Management
    getShops: (params?: any) => api.get('/api/admin/shops', { ...params, service: 'GATEWAY' }),
    createShop: (data: any) => api.post('/api/admin/shops', data, { service: 'GATEWAY' }),
    getShop: (id: string) => api.get(`/api/admin/shops/${id}`, { service: 'GATEWAY' }),
    updateShop: (id: string, data: any) => api.put(`/api/admin/shops/${id}`, data, { service: 'GATEWAY' }),
    
    // User Management
    getUsers: (params?: any) => api.get('/api/admin/users', { ...params, service: 'GATEWAY' }),
    createUser: (data: any) => api.post('/api/admin/users', data, { service: 'GATEWAY' }),
    getUser: (id: string) => api.get(`/api/admin/users/${id}`, { service: 'GATEWAY' }),
    updateUser: (id: string, data: any) => api.put(`/api/admin/users/${id}`, data, { service: 'GATEWAY' }),
    deleteUser: (id: string) => api.delete(`/api/admin/users/${id}`, { service: 'GATEWAY' }),
    
    // Salesman Management
    getSalesmen: (params?: any) => api.get('/api/admin/salesmen', { ...params, service: 'GATEWAY' }),
    createSalesman: (data: any) => api.post('/api/admin/salesmen', data, { service: 'GATEWAY' }),
    getSalesman: (id: string) => api.get(`/api/admin/salesmen/${id}`, { service: 'GATEWAY' }),
    updateSalesman: (id: string, data: any) => api.put(`/api/admin/salesmen/${id}`, data, { service: 'GATEWAY' }),
    deleteSalesman: (id: string) => api.delete(`/api/admin/salesmen/${id}`, { service: 'GATEWAY' }),
    
    // Role and Permission Management
    getRoles: (params?: any) => api.get('/api/admin/roles', { ...params, service: 'GATEWAY' }),
    createRole: (data: any) => api.post('/api/admin/roles', data, { service: 'GATEWAY' }),
    getPermissions: (params?: any) => api.get('/api/admin/permissions', { ...params, service: 'GATEWAY' }),
    createPermission: (data: any) => api.post('/api/admin/permissions', data, { service: 'GATEWAY' }),
  },

  // Dashboard endpoints
  dashboard: {
    getMetrics: () => api.get('/api/dashboard/metrics', { service: 'GATEWAY' }),
  },

  // Gateway endpoints
  gateway: {
    getHealth: () => api.get('/gateway/health', { requireAuth: false, service: 'GATEWAY' }),
    getVersion: () => api.get('/gateway/version', { requireAuth: false, service: 'GATEWAY' }),
    getServices: () => api.get('/gateway/services', { requireAuth: false, service: 'GATEWAY' }),
  },
};