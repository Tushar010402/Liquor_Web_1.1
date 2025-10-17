import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types';
import { TokenManager } from '@/lib/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
  clearError: () => void;
  
  // Computed values
  getUserRole: () => UserRole | null;
  hasRole: (roles: UserRole[]) => boolean;
  hasPermission: (permissions: string[]) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setUser: (user) => {
        set({ 
          user, 
          isAuthenticated: true, 
          error: null 
        });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      setError: (error) => {
        set({ error });
      },

      logout: () => {
        TokenManager.clearTokens();
        set({ 
          user: null, 
          isAuthenticated: false, 
          error: null 
        });
      },

      clearError: () => {
        set({ error: null });
      },

      getUserRole: () => {
        const { user } = get();
        return user?.role || null;
      },

      hasRole: (roles) => {
        const { user } = get();
        return user ? roles.includes(user.role) : false;
      },

      hasPermission: (permissions) => {
        const { user } = get();
        if (!user) return false;
        
        // Define role-based permissions
        const rolePermissions: Record<UserRole, string[]> = {
          saas_admin: ['*'], // All permissions
          admin: [
            'manage_users', 'manage_shops', 'create_sales', 'create_daily_sales',
            'approve_sales', 'approve_returns', 'create_money_collection',
            'approve_money_collection', 'manage_inventory', 'manage_finance',
            'view_reports', 'manage_settings', 'view_inventory', 'view_finance'
          ],
          manager: [
            'create_sales', 'create_daily_sales', 'approve_sales', 'approve_returns', 
            'create_money_collection', 'approve_money_collection',
            'manage_inventory', 'manage_users', 'view_reports', 'view_inventory', 'view_finance'
          ],
          executive: [
            'view_sales', 'approve_money_collection', 'view_finance', 'view_reports'
          ],
          assistant_manager: [
            'create_money_collection', 'manage_expenses', 'verify_stock', 'view_sales'
          ],
          salesman: [
            'create_sales', 'create_daily_sales', 'view_inventory', 'view_own_sales'
          ]
        };
        
        const userPermissions = rolePermissions[user.role] || [];
        
        // SaaS admin has all permissions
        if (userPermissions.includes('*')) {
          return true;
        }
        
        // Check if user has all required permissions
        return permissions.every(permission => 
          userPermissions.includes(permission)
        );
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);