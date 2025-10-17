'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Eye,
  PieChart,
  Activity
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Card, MetricCard } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ReportData {
  sales: {
    total: number;
    growth: number;
    transactions: number;
  };
  inventory: {
    total_items: number;
    total_value: number;
    low_stock: number;
  };
  finance: {
    revenue: number;
    expenses: number;
    profit: number;
  };
  users: {
    active: number;
    total: number;
  };
}

interface ChartData {
  name: string;
  value: number;
  amount?: number;
}

export default function ReportsPage() {
  const { hasPermission } = useAuthStore();
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  const [selectedReport, setSelectedReport] = useState<string>('overview');
  const [chartData, setChartData] = useState<ChartData[]>([]);

  const canViewReports = hasPermission(['view_reports']);

  useEffect(() => {
    if (canViewReports) {
      loadReportData();
    }
  }, [canViewReports, dateRange]);

  const loadReportData = async () => {
    setLoading(true);
    try {
      const response = await apiUtils.reports.getOverview({
        start_date: dateRange.start,
        end_date: dateRange.end
      });
      
      if (response.success && response.data) {
        setReportData(response.data);
        
        // Generate chart data
        const mockChartData = [
          { name: 'Sales', value: response.data.sales?.total || 0, amount: response.data.sales?.total || 0 },
          { name: 'Revenue', value: response.data.finance?.revenue || 0, amount: response.data.finance?.revenue || 0 },
          { name: 'Inventory', value: response.data.inventory?.total_value || 0, amount: response.data.inventory?.total_value || 0 },
          { name: 'Expenses', value: response.data.finance?.expenses || 0, amount: response.data.finance?.expenses || 0 },
        ];
        setChartData(mockChartData);
      }
    } catch (error) {
      console.error('Failed to load report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const reportMetrics = reportData ? [
    {
      title: 'Total Revenue',
      value: formatCurrency(reportData.finance?.revenue || 0),
      change: { value: 15, type: 'increase' as const },
      icon: <DollarSign className="w-4 h-4" />
    },
    {
      title: 'Total Sales',
      value: reportData.sales?.transactions || 0,
      change: { value: reportData.sales?.growth || 0, type: 'increase' as const },
      icon: <TrendingUp className="w-4 h-4" />
    },
    {
      title: 'Active Users',
      value: reportData.users?.active || 0,
      icon: <Users className="w-4 h-4" />
    },
    {
      title: 'Inventory Value',
      value: formatCurrency(reportData.inventory?.total_value || 0),
      icon: <Package className="w-4 h-4" />
    },
  ] : [];

  const reportCategories = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'sales', name: 'Sales Analytics', icon: TrendingUp },
    { id: 'inventory', name: 'Inventory Reports', icon: Package },
    { id: 'financial', name: 'Financial Reports', icon: DollarSign },
    { id: 'user', name: 'User Analytics', icon: Users },
  ];

  if (!canViewReports) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
            <p className="text-gray-600">You don't have permission to view reports.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">
              View sales reports, analytics, and business insights
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </Button>
            <Button variant="outline" onClick={loadReportData} className="flex items-center space-x-2">
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        {/* Date Range Filter */}
        <Card className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <label className="text-sm font-medium text-gray-700">From:</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">To:</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={loadReportData}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Report Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {reportCategories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedReport === category.id;
            
            return (
              <motion.button
                key={category.id}
                onClick={() => setSelectedReport(category.id)}
                className={`p-4 rounded-xl text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 shadow-sm'
                    : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`p-2 rounded-lg inline-flex ${
                  isActive ? 'bg-white shadow-sm' : 'bg-gray-50'
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-purple-600' : 'text-gray-600'}`} />
                </div>
                <div className={`mt-2 text-sm font-medium ${isActive ? 'text-purple-900' : 'text-gray-900'}`}>
                  {category.name}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Metrics */}
        {reportData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportMetrics.map((metric, index) => (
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
        )}

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Performance Overview</h3>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <PieChart className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <BarChart3 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {loading ? (
                <div className="h-64 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Chart visualization will be displayed here</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Top Categories/Items */}
          <div>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Top Performers</h3>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-200 rounded"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/2 mt-1"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {['Premium Whiskey', 'Local Beer', 'Imported Wine', 'Vodka Premium', 'Rum Gold'].map((item, index) => (
                      <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded text-white text-xs flex items-center justify-center font-semibold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{item}</div>
                            <div className="text-sm text-gray-500">{Math.floor(Math.random() * 50) + 10} units</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-600">
                            {formatCurrency(Math.floor(Math.random() * 50000) + 10000)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          
          <div className="space-y-3">
            {loading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mt-1"></div>
                      </div>
                      <div className="w-16 h-6 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { action: 'New sale recorded', details: 'Invoice #12345 - ₹25,000', time: '2 minutes ago', type: 'sale' },
                  { action: 'Inventory updated', details: 'Premium Whiskey - Stock added', time: '15 minutes ago', type: 'inventory' },
                  { action: 'User login', details: 'John Doe - Manager access', time: '1 hour ago', type: 'user' },
                  { action: 'Report generated', details: 'Monthly sales report', time: '2 hours ago', type: 'report' },
                  { action: 'Payment received', details: 'Invoice #12340 - ₹18,500', time: '3 hours ago', type: 'payment' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                      <Activity className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{activity.action}</div>
                      <div className="text-sm text-gray-500">{activity.details}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">{activity.time}</div>
                      <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                        activity.type === 'sale' ? 'bg-green-100 text-green-700' :
                        activity.type === 'inventory' ? 'bg-blue-100 text-blue-700' :
                        activity.type === 'user' ? 'bg-purple-100 text-purple-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {activity.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}