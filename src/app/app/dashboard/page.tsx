'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Calendar
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useDashboardStore } from '@/store/app-store';
import { MetricCard } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { formatCurrency, getTimeRemaining } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { metrics, loading, setMetrics, setLoading, setError } = useDashboardStore();
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    // Set demo data directly - no API calls
    setLoading(true);
    setMetrics({
      todaySales: 35420.50,
      totalProducts: 156,
      lowStockItems: 8,
      pendingApprovals: 3,
      dailyGrowth: 12.5,
      weeklyGrowth: 8.3,
      monthlyRevenue: 2450000.75,
      customerCount: 89
    });
    setLoading(false);
  }, [setMetrics, setLoading]);

  // Update time remaining for money collection every minute
  useEffect(() => {
    const updateTime = () => {
      const remaining = getTimeRemaining();
      setTimeRemaining(remaining);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getRoleSpecificMetrics = () => {
    if (!metrics) return [];

    switch (user?.role) {
      case 'salesman':
        return [
          {
            title: 'Today\'s Sales',
            value: formatCurrency(metrics.todaySales || 0),
            change: { value: 12, type: 'increase' as const },
            icon: <ShoppingCart className="w-4 h-4" />
          },
          {
            title: 'Items Sold',
            value: metrics.todayItemsSold || 0,
            change: { value: 8, type: 'increase' as const },
            icon: <Package className="w-4 h-4" />
          },
          {
            title: 'Pending Returns',
            value: metrics.pendingReturns || 0,
            icon: <AlertCircle className="w-4 h-4" />
          },
        ];

      case 'manager':
      case 'admin':
        return [
          {
            title: 'Total Sales',
            value: formatCurrency(metrics.totalSales || 0),
            change: { value: 15, type: 'increase' as const },
            icon: <DollarSign className="w-4 h-4" />
          },
          {
            title: 'Active Salesmen',
            value: metrics.activeSalesmen || 0,
            icon: <Users className="w-4 h-4" />
          },
          {
            title: 'Pending Approvals',
            value: metrics.pendingApprovals || 0,
            icon: <Clock className="w-4 h-4" />
          },
          {
            title: 'Low Stock Items',
            value: metrics.lowStockItems || 0,
            icon: <Package className="w-4 h-4" />
          },
        ];

      case 'assistant_manager':
        return [
          {
            title: 'Money Collections',
            value: formatCurrency(metrics.todayCollections || 0),
            change: { value: 5, type: 'increase' as const },
            icon: <DollarSign className="w-4 h-4" />
          },
          {
            title: 'Expenses Today',
            value: formatCurrency(metrics.todayExpenses || 0),
            icon: <TrendingDown className="w-4 h-4" />
          },
          {
            title: 'Stock Verifications',
            value: metrics.stockVerifications || 0,
            icon: <CheckCircle className="w-4 h-4" />
          },
        ];

      default:
        return [
          {
            title: 'Total Revenue',
            value: formatCurrency(metrics.totalRevenue || 0),
            change: { value: 20, type: 'increase' as const },
            icon: <DollarSign className="w-4 h-4" />
          },
          {
            title: 'Total Orders',
            value: metrics.totalOrders || 0,
            change: { value: 10, type: 'increase' as const },
            icon: <ShoppingCart className="w-4 h-4" />
          },
          {
            title: 'Active Users',
            value: metrics.activeUsers || 0,
            icon: <Users className="w-4 h-4" />
          },
          {
            title: 'Inventory Value',
            value: formatCurrency(metrics.inventoryValue || 0),
            icon: <Package className="w-4 h-4" />
          },
        ];
    }
  };

  const roleMetrics = getRoleSpecificMetrics();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {getGreeting()}, {user?.first_name}!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your business today.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Today</p>
              <p className="font-semibold text-gray-900">
                {new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Time Remaining Alert (for roles that need it) */}
        {(user?.role === 'salesman' || user?.role === 'assistant_manager') && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center space-x-3"
          >
            <Clock className="w-5 h-5 text-orange-600" />
            <div>
              <p className="font-semibold text-orange-800">Money Collection Deadline</p>
              <p className="text-sm text-orange-700">
                Time remaining: {timeRemaining}
              </p>
            </div>
          </motion.div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roleMetrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <MetricCard
                title={metric.title}
                value={metric.value}
                change={metric.change}
                icon={metric.icon}
              />
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {user?.role === 'salesman' && (
              <>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/sales')}
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>Create Sale</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/sales')}
                >
                  <BarChart3 className="w-6 h-6" />
                  <span>Daily Sales</span>
                </Button>
              </>
            )}
            
            {user?.role === 'assistant_manager' && (
              <>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/finance')}
                >
                  <DollarSign className="w-6 h-6" />
                  <span>Money Collection</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/inventory')}
                >
                  <Package className="w-6 h-6" />
                  <span>Stock Verification</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/finance')}
                >
                  <TrendingDown className="w-6 h-6" />
                  <span>Add Expense</span>
                </Button>
              </>
            )}
            
            {(user?.role === 'manager' || user?.role === 'admin') && (
              <>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/sales')}
                >
                  <CheckCircle className="w-6 h-6" />
                  <span>Approve Sales</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/users')}
                >
                  <Users className="w-6 h-6" />
                  <span>Manage Users</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/reports')}
                >
                  <BarChart3 className="w-6 h-6" />
                  <span>View Reports</span>
                </Button>
                <Button 
                  className="h-24 flex-col space-y-2" 
                  variant="outline"
                  onClick={() => router.push('/app/inventory')}
                >
                  <Package className="w-6 h-6" />
                  <span>Inventory</span>
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {loading ? (
                <div className="animate-pulse space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No recent activity</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
            <div className="space-y-4">
              <div className="text-center py-8 text-gray-500">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No new notifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}