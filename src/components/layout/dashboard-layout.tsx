'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Wine,
  ChevronDown,
  Bell,
  Search,
  User,
  Shield,
  CheckCircle,
  Award
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useUIStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  permissions: string[];
  badge?: string;
}

const navigationItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/app/dashboard',
    permissions: ['*'],
  },
  {
    id: 'sales',
    label: 'Daily Sales',
    icon: ShoppingCart,
    href: '/app/sales',
    permissions: ['create_sales', 'view_sales', 'approve_sales'],
  },
  {
    id: 'approvals',
    label: 'Approvals',
    icon: CheckCircle,
    href: '/app/approvals',
    permissions: ['approve_sales', 'approve_finance', 'approve_expenses'],
    badge: '3',
  },
  {
    id: 'inventory-brands',
    label: 'Brand Management',
    icon: Award,
    href: '/app/inventory/brands',
    permissions: ['manage_inventory', 'view_inventory'],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Package,
    href: '/app/inventory',
    permissions: ['manage_inventory', 'view_inventory'],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: DollarSign,
    href: '/app/finance',
    permissions: ['manage_finance', 'view_finance', 'create_money_collection'],
  },
  {
    id: 'admin',
    label: 'Admin Panel',
    icon: Shield,
    href: '/app/admin',
    permissions: ['saas_admin'],
  },
  {
    id: 'users',
    label: 'Users',
    icon: Users,
    href: '/app/users',
    permissions: ['manage_users'],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    href: '/app/reports',
    permissions: ['view_reports'],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/app/settings',
    permissions: ['manage_settings'],
  },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, hasPermission } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar, setSidebarCollapsed } = useUIStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/app/auth/login');
  };

  const visibleNavItems = navigationItems.filter(item => {
    // Show all items to everyone if they have '*' permission
    if (item.permissions.includes('*')) {
      return true;
    }
    
    // Special handling for saas_admin role
    if (item.permissions.includes('saas_admin')) {
      return user?.role === 'saas_admin';
    }
    
    // Regular permission check for other items
    return hasPermission(item.permissions);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <AnimatePresence>
        <motion.aside
          initial={{ x: sidebarCollapsed ? -280 : 0 }}
          animate={{ x: sidebarCollapsed ? -280 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-gray-200 lg:translate-x-0"
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Wine className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">LiquorPro</h1>
                <p className="text-xs text-gray-500 capitalize">{user?.role.replace('_', ' ')}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleSidebar}
              className="lg:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-1 overflow-y-auto">
            {isClient && visibleNavItems.map((item, index) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;
              
              // Add section dividers for better organization
              const showDivider = (
                (item.id === 'approvals' && index > 0) ||
                (item.id === 'admin' && index > 0) ||
                (item.id === 'users' && index > 0)
              );
              
              return (
                <div key={item.id}>
                  {showDivider && (
                    <div className="py-2">
                      <div className="h-px bg-gray-200"></div>
                    </div>
                  )}
                  <motion.button
                    onClick={() => router.push(item.href)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 border border-purple-200 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`p-2 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-white shadow-sm' 
                        : 'group-hover:bg-white group-hover:shadow-sm'
                    }`}>
                      <Icon className={`w-4 h-4 ${isActive ? 'text-purple-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
                    </div>
                    <span className={`font-medium flex-1 ${isActive ? 'text-purple-900' : ''}`}>
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </motion.button>
                </div>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.email}
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>

      {/* Mobile Overlay */}
      {!sidebarCollapsed && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* Main Content */}
      <div className={`lg:ml-64 ${sidebarCollapsed ? 'ml-0' : 'ml-0'}`}>
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={toggleSidebar}
                className="lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div className="hidden sm:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </Button>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {user?.first_name}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}