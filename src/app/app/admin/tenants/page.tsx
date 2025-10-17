'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2,
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  Settings,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Activity,
  Database,
  CreditCard,
  Globe,
  RefreshCw,
  MoreHorizontal
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Card, MetricCard } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';

interface Tenant {
  id: string;
  name: string;
  domain: string;
  owner_name: string;
  owner_email: string;
  phone: string;
  address: string;
  subscription_plan: 'basic' | 'professional' | 'enterprise';
  subscription_status: 'active' | 'inactive' | 'suspended' | 'trial';
  created_at: string;
  last_login: string;
  user_count: number;
  monthly_revenue: number;
  storage_used: number;
  storage_limit: number;
  api_calls: number;
  api_limit: number;
  features: string[];
}

export default function TenantsManagementPage() {
  const { user } = useAuthStore();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Redirect non-admin users
    if (user && user.role !== 'saas_admin') {
      window.location.href = '/app/dashboard';
      return;
    }
    
    loadTenants();
  }, [user, planFilter, statusFilter]);

  const loadTenants = async () => {
    setLoading(true);
    try {
      const response = await apiUtils.saas.getTenants({
        plan: planFilter === 'all' ? undefined : planFilter,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: searchTerm
      });
      
      if (response.success && response.data) {
        setTenants(response.data);
      }
    } catch (error) {
      console.error('Failed to load tenants');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      trial: { bg: 'bg-blue-100', text: 'text-blue-800', icon: Activity },
      inactive: { bg: 'bg-gray-100', text: 'text-gray-800', icon: XCircle },
      suspended: { bg: 'bg-red-100', text: 'text-red-800', icon: AlertTriangle },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.inactive;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <Icon className="w-3 h-3" />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const getPlanBadge = (plan: string) => {
    const planConfig = {
      basic: { bg: 'bg-gray-100', text: 'text-gray-800' },
      professional: { bg: 'bg-purple-100', text: 'text-purple-800' },
      enterprise: { bg: 'bg-gold-100', text: 'text-gold-800' },
    };

    const config = planConfig[plan as keyof typeof planConfig] || planConfig.basic;

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {plan.charAt(0).toUpperCase() + plan.slice(1)}
      </span>
    );
  };

  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tenant.owner_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tenant.domain.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlan = planFilter === 'all' || tenant.subscription_plan === planFilter;
    const matchesStatus = statusFilter === 'all' || tenant.subscription_status === statusFilter;
    
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const tenantMetrics = [
    {
      title: 'Total Tenants',
      value: tenants.length,
      change: { value: 12, type: 'increase' as const },
      icon: <Building2 className="w-4 h-4" />
    },
    {
      title: 'Active Subscriptions',
      value: tenants.filter(t => t.subscription_status === 'active').length,
      change: { value: 8, type: 'increase' as const },
      icon: <CheckCircle className="w-4 h-4" />
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(tenants.reduce((sum, t) => sum + t.monthly_revenue, 0)),
      change: { value: 15, type: 'increase' as const },
      icon: <DollarSign className="w-4 h-4" />
    },
    {
      title: 'Trial Accounts',
      value: tenants.filter(t => t.subscription_status === 'trial').length,
      icon: <Activity className="w-4 h-4" />
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tenant Management</h1>
            <p className="text-gray-600 mt-1">
              Manage all platform tenants and their subscriptions
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Tenant
            </Button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tenantMetrics.map((metric, index) => (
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
                  placeholder="Search tenants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Plans</option>
                <option value="basic">Basic</option>
                <option value="professional">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="trial">Trial</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Tenants List */}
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
        ) : filteredTenants.length === 0 ? (
          <Card className="p-12 text-center">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tenants found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || planFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters or search terms.'
                : 'Get started by adding your first tenant.'
              }
            </p>
            {!searchTerm && planFilter === 'all' && statusFilter === 'all' && (
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add First Tenant
              </Button>
            )}
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredTenants.map((tenant) => (
              <motion.div
                key={tenant.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                layout
              >
                <Card className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-purple-600" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-semibold text-gray-900">{tenant.name}</h3>
                          {getStatusBadge(tenant.subscription_status)}
                          {getPlanBadge(tenant.subscription_plan)}
                        </div>
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <Globe className="w-3 h-3" />
                            <span>{tenant.domain}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{tenant.user_count} users</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>Created {formatDate(tenant.created_at)}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-6 mt-2 text-sm">
                          <span className="text-gray-600">
                            Owner: {tenant.owner_name} ({tenant.owner_email})
                          </span>
                          <span className="font-semibold text-green-600">
                            Revenue: {formatCurrency(tenant.monthly_revenue)}/mo
                          </span>
                          <span className="text-gray-600">
                            Storage: {tenant.storage_used}GB / {tenant.storage_limit}GB
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedTenant(tenant);
                          setShowDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      
                      <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                      
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tenant Details Modal */}
        {showDetails && selectedTenant && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black bg-opacity-50"
                onClick={() => setShowDetails(false)}
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selectedTenant.name}</h2>
                      <p className="text-sm text-gray-600">{selectedTenant.domain}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setShowDetails(false)}>
                    <XCircle className="w-5 h-5" />
                  </Button>
                </div>

                <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Basic Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Owner:</span>
                          <span>{selectedTenant.owner_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Email:</span>
                          <span>{selectedTenant.owner_email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Phone:</span>
                          <span>{selectedTenant.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Address:</span>
                          <span className="text-right">{selectedTenant.address}</span>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Subscription Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Plan:</span>
                          {getPlanBadge(selectedTenant.subscription_plan)}
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          {getStatusBadge(selectedTenant.subscription_status)}
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monthly Revenue:</span>
                          <span className="font-semibold text-green-600">
                            {formatCurrency(selectedTenant.monthly_revenue)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last Login:</span>
                          <span>{formatDate(selectedTenant.last_login)}</span>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Usage Statistics */}
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Usage Statistics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{selectedTenant.user_count}</div>
                        <div className="text-sm text-gray-600">Total Users</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {selectedTenant.storage_used}GB
                        </div>
                        <div className="text-sm text-gray-600">
                          Storage Used / {selectedTenant.storage_limit}GB
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${(selectedTenant.storage_used / selectedTenant.storage_limit) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{selectedTenant.api_calls}</div>
                        <div className="text-sm text-gray-600">
                          API Calls / {selectedTenant.api_limit}
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Features */}
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Enabled Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTenant.features.map((feature) => (
                        <span key={feature} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </Card>

                  {/* Actions */}
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button variant="outline">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Billing
                    </Button>
                    <Button variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Manage Users
                    </Button>
                    <Button>
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}