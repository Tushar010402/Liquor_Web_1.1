'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package,
  Plus,
  Search,
  Edit,
  Eye,
  Trash2,
  BarChart3,
  TrendingUp,
  Award,
  Star,
  RefreshCw,
  Download,
  Image,
  Filter
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Card, MetricCard } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface Brand {
  id: string;
  name: string;
  category: string;
  description?: string;
  country_of_origin?: string;
  manufacturer?: string;
  image_url?: string;
  product_count: number;
  total_stock_value: number;
  avg_price: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export default function BrandManagementPage() {
  const { hasPermission } = useAuthStore();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const canManageInventory = hasPermission(['manage_inventory']);

  useEffect(() => {
    loadBrands();
  }, [categoryFilter, statusFilter]);

  const loadBrands = async () => {
    setLoading(true);
    try {
      const response = await apiUtils.inventory.getBrands({
        category: categoryFilter === 'all' ? undefined : categoryFilter,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: searchTerm
      });
      
      if (response.success && response.data) {
        setBrands(response.data);
      }
    } catch (error) {
      console.error('Failed to load brands:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBrands = brands.filter(brand =>
    brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.manufacturer?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const brandMetrics = [
    {
      title: 'Total Brands',
      value: brands.length,
      change: { value: 8, type: 'increase' as const },
      icon: <Award className="w-4 h-4" />
    },
    {
      title: 'Active Brands',
      value: brands.filter(b => b.status === 'active').length,
      icon: <Star className="w-4 h-4" />
    },
    {
      title: 'Total Products',
      value: brands.reduce((sum, b) => sum + b.product_count, 0),
      icon: <Package className="w-4 h-4" />
    },
    {
      title: 'Total Value',
      value: formatCurrency(brands.reduce((sum, b) => sum + b.total_stock_value, 0)),
      change: { value: 15, type: 'increase' as const },
      icon: <TrendingUp className="w-4 h-4" />
    },
  ];

  const categories = [...new Set(brands.map(b => b.category))];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Brand Management</h1>
            <p className="text-gray-600 mt-1">
              Manage brands and their product portfolios
            </p>
          </div>
          
          {canManageInventory && (
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </Button>
              <Button className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Plus className="w-4 h-4" />
                <span>Add Brand</span>
              </Button>
            </div>
          )}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandMetrics.map((metric, index) => (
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

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search brands..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={loadBrands}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Brands Grid */}
        <div className="space-y-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6 animate-pulse">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredBrands.length === 0 ? (
            <Card className="p-12 text-center">
              <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No brands found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                  ? 'Try adjusting your filters or search terms.'
                  : 'Get started by adding your first brand.'
                }
              </p>
              {canManageInventory && !searchTerm && categoryFilter === 'all' && statusFilter === 'all' && (
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Brand
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((brand) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  layout
                >
                  <Card className="p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                          {brand.image_url ? (
                            <img 
                              src={brand.image_url} 
                              alt={brand.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                          ) : (
                            <Award className="w-8 h-8 text-purple-600" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{brand.name}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              brand.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {brand.status}
                            </span>
                          </div>
                          
                          <p className="text-sm text-gray-600">{brand.category}</p>
                          {brand.manufacturer && (
                            <p className="text-xs text-gray-500 mt-1">by {brand.manufacturer}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        
                        {canManageInventory && (
                          <>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    {brand.description && (
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{brand.description}</p>
                    )}

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{brand.product_count}</div>
                        <div className="text-xs text-gray-600">Products</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">
                          {formatCurrency(brand.avg_price)}
                        </div>
                        <div className="text-xs text-gray-600">Avg Price</div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Stock Value</span>
                        <span className="text-sm font-bold text-purple-700">
                          {formatCurrency(brand.total_stock_value)}
                        </span>
                      </div>
                    </div>

                    {brand.country_of_origin && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center text-xs text-gray-500">
                          <span>Origin: {brand.country_of_origin}</span>
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        {filteredBrands.length > 0 && (
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {filteredBrands.length}
                </div>
                <div className="text-sm text-gray-600">Total Brands</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {filteredBrands.reduce((sum, brand) => sum + brand.product_count, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(filteredBrands.reduce((sum, brand) => sum + brand.total_stock_value, 0))}
                </div>
                <div className="text-sm text-gray-600">Total Stock Value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatCurrency(
                    filteredBrands.reduce((sum, brand) => sum + brand.avg_price, 0) / 
                    (filteredBrands.length || 1)
                  )}
                </div>
                <div className="text-sm text-gray-600">Average Price</div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}