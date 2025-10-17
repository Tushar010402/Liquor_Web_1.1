'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus,
  Search,
  Filter,
  Calendar,
  ShoppingCart,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  ArrowUpDown,
  Download,
  RefreshCw
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useSalesStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import CreateSaleModal from '@/components/sales/create-sale-modal';
import DailyBulkSalesModal from '@/components/sales/daily-bulk-sales-modal';

export default function SalesPage() {
  const { user, hasPermission } = useAuthStore();
  const { dailySales, loading, setDailySales, setLoading, setError } = useSalesStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDailyBulkModal, setShowDailyBulkModal] = useState(false);

  const canCreateSales = hasPermission(['create_sales']) || hasPermission(['create_daily_sales']);
  const canApproveSales = hasPermission(['approve_sales']);
  const canViewAllSales = hasPermission(['approve_sales', 'view_reports']);

  useEffect(() => {
    loadSales();
  }, [selectedDate, statusFilter]);

  const loadSales = async () => {
    setLoading(true);
    try {
      const response = await apiUtils.sales.getDailySales({
        date: selectedDate,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: searchTerm
      });
      
      if (response.success && response.data) {
        setDailySales(response.data);
      }
    } catch (error) {
      setError('Failed to load sales data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock },
      approved: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <Icon className="w-3 h-3" />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const filteredSales = dailySales.filter(sale =>
    sale.invoice_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.salesman_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Daily Sales</h1>
            <p className="text-gray-600 mt-1">
              Manage and track daily sales transactions
            </p>
          </div>
          
          {canCreateSales && (
            <div className="flex items-center space-x-3">
              <Button 
                onClick={() => setShowDailyBulkModal(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Daily Bulk Entry</span>
                <span className="ml-1 px-2 py-1 bg-white bg-opacity-20 rounded-full text-xs font-medium">
                  Fast
                </span>
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowCreateModal(true)}
                className="flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Single Sale</span>
              </Button>
            </div>
          )}
        </div>

        {/* Filters and Search */}
        <Card className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search sales..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Date Filter */}
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={loadSales}>
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Sales List */}
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="p-6 animate-pulse">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                    <div className="w-20 h-6 bg-gray-200 rounded"></div>
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredSales.length === 0 ? (
            <Card className="p-12 text-center">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No sales found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your filters or search terms.' 
                  : 'Get started by creating your first sale.'
                }
              </p>
              {canCreateSales && !searchTerm && statusFilter === 'all' && (
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Sale
                </Button>
              )}
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredSales.map((sale) => (
                <motion.div
                  key={sale.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  layout
                >
                  <Card className="p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <ShoppingCart className="w-6 h-6 text-purple-600" />
                        </div>
                        
                        <div>
                          <div className="flex items-center space-x-3">
                            <h3 className="font-semibold text-gray-900">
                              #{sale.invoice_number}
                            </h3>
                            {getStatusBadge(sale.status)}
                          </div>
                          
                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                            <span>Customer: {sale.customer_name || 'Walk-in'}</span>
                            <span>•</span>
                            <span>Salesman: {sale.salesman_name}</span>
                            <span>•</span>
                            <span>{formatDate(sale.created_at)}</span>
                          </div>
                          
                          <div className="flex items-center space-x-4 mt-2 text-sm">
                            <span className="text-gray-600">
                              Items: {sale.total_items}
                            </span>
                            <span className="font-semibold text-green-600">
                              Total: {formatCurrency(sale.total_amount)}
                            </span>
                            {sale.discount_amount > 0 && (
                              <span className="text-red-600">
                                Discount: {formatCurrency(sale.discount_amount)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        
                        {(canCreateSales && sale.status === 'pending') && (
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                        
                        {canApproveSales && sale.status === 'pending' && (
                          <>
                            <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Summary Stats */}
        {filteredSales.length > 0 && (
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {filteredSales.length}
                </div>
                <div className="text-sm text-gray-600">Total Sales</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(filteredSales.reduce((sum, sale) => sum + sale.total_amount, 0))}
                </div>
                <div className="text-sm text-gray-600">Total Amount</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {filteredSales.reduce((sum, sale) => sum + sale.total_items, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Items</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(filteredSales.reduce((sum, sale) => sum + sale.discount_amount, 0))}
                </div>
                <div className="text-sm text-gray-600">Total Discounts</div>
              </div>
            </div>
          </Card>
        )}

        {/* Modals */}
        <CreateSaleModal 
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
        />
        
        <DailyBulkSalesModal
          isOpen={showDailyBulkModal}
          onClose={() => setShowDailyBulkModal(false)}
          onSuccess={(record) => {
            // Refresh the sales list
            loadSales();
            console.log('Daily bulk sales saved:', record);
          }}
        />
      </div>
    </DashboardLayout>
  );
}