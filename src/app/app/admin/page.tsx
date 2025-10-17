'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Database,
  Globe,
  Shield,
  Activity
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useSaaSStore } from '@/store/app-store';
import { MetricCard } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

export default function AdminDashboardPage() {
  const { user } = useAuthStore();
  const { subscription, loading, setSubscription, setLoading, setError } = useSaaSStore();
  const [systemMetrics, setSystemMetrics] = useState({
    totalTenants: 0,
    activeTenants: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    totalUsers: 0,
    activeUsers: 0,
    systemHealth: 'healthy',
    uptime: '99.9%'
  });

  useEffect(() => {
    // Redirect non-admin users
    if (user && user.role !== 'saas_admin') {
      window.location.href = '/app/dashboard';
      return;
    }

    const loadAdminData = async () => {
      setLoading(true);
      try {
        // Load SaaS admin specific data
        const [subscriptionResponse, metricsResponse] = await Promise.all([
          apiUtils.saas.getSubscriptions(),
          apiUtils.saas.getSystemMetrics()
        ]);

        if (subscriptionResponse.success) {
          setSubscription(subscriptionResponse.data);
        }

        if (metricsResponse.success && metricsResponse.data) {
          setSystemMetrics(metricsResponse.data);
        }
      } catch (error) {
        setError('Failed to load admin dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadAdminData();
  }, [user, setSubscription, setLoading, setError]);

  const adminMetrics = [
    {
      title: 'Total Tenants',
      value: systemMetrics.totalTenants,
      change: { value: 12, type: 'increase' as const },
      icon: <Building2 className="w-4 h-4" />
    },
    {
      title: 'Active Users',
      value: systemMetrics.activeUsers,
      change: { value: 8, type: 'increase' as const },
      icon: <Users className="w-4 h-4" />
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(systemMetrics.monthlyRevenue),
      change: { value: 25, type: 'increase' as const },
      icon: <DollarSign className="w-4 h-4" />
    },
    {
      title: 'System Uptime',
      value: systemMetrics.uptime,
      icon: <Activity className="w-4 h-4" />
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Admin Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-6 h-6 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">
                SaaS Administrator
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              System Overview
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and manage the entire LiquorPro platform.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">System Status</p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-green-700">Operational</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Health Alert */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3"
        >
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div>
            <p className="font-semibold text-green-800">All Systems Operational</p>
            <p className="text-sm text-green-700">
              No critical issues detected. System running smoothly.
            </p>
          </div>
        </motion.div>

        {/* Admin Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminMetrics.map((metric, index) => (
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

        {/* Admin Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Building2 className="w-6 h-6" />
              <span>Manage Tenants</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Users className="w-6 h-6" />
              <span>User Management</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <BarChart3 className="w-6 h-6" />
              <span>Analytics</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Database className="w-6 h-6" />
              <span>System Logs</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <DollarSign className="w-6 h-6" />
              <span>Billing</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Globe className="w-6 h-6" />
              <span>Global Settings</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Shield className="w-6 h-6" />
              <span>Security</span>
            </Button>
            <Button className="h-24 flex-col space-y-2" variant="outline">
              <Activity className="w-6 h-6" />
              <span>Monitoring</span>
            </Button>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tenant Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tenant Activity</h3>
            <div className="space-y-4">
              {loading ? (
                <div className="animate-pulse space-y-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                      <div className="w-16 h-6 bg-gray-200 rounded"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">New tenant registered</p>
                      <p className="text-sm text-gray-500">Premium Wine Store - 2 hours ago</p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Payment received</p>
                      <p className="text-sm text-gray-500">City Liquors - Annual subscription</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Paid</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Support ticket</p>
                      <p className="text-sm text-gray-500">ABC Wines - Integration issue</p>
                    </div>
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Open</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">API Gateway</span>
                </div>
                <span className="text-sm text-green-700">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Database</span>
                </div>
                <span className="text-sm text-green-700">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Authentication Service</span>
                </div>
                <span className="text-sm text-green-700">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Storage</span>
                </div>
                <span className="text-sm text-green-700">Healthy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}