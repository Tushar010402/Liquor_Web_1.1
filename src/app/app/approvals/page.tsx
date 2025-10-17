'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  User,
  DollarSign,
  ShoppingCart,
  Package,
  Receipt,
  AlertTriangle,
  Calendar,
  Search,
  Filter,
  FileText,
  MessageSquare,
  RefreshCw
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useSalesStore, useFinanceStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Card, MetricCard } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { apiUtils } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ApprovalItem {
  id: string;
  type: 'sale' | 'money_collection' | 'expense' | 'stock_purchase';
  title: string;
  description: string;
  amount: number;
  submitted_by: string;
  submitted_at: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  details: any;
}

export default function ApprovalsPage() {
  const { user, hasPermission } = useAuthStore();
  const [approvals, setApprovals] = useState<ApprovalItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [approvalComment, setApprovalComment] = useState('');

  const canApproveSales = hasPermission(['approve_sales']);
  const canApproveFinance = hasPermission(['approve_money_collection', 'manage_finance']);
  const canApproveExpenses = hasPermission(['manage_finance']);
  const canApproveStock = hasPermission(['manage_inventory']);

  useEffect(() => {
    // Redirect if user doesn't have approval permissions
    if (!canApproveSales && !canApproveFinance && !canApproveExpenses && !canApproveStock) {
      window.location.href = '/app/dashboard';
      return;
    }
    
    loadApprovals();
  }, [typeFilter, priorityFilter]);

  const loadApprovals = async () => {
    setLoading(true);
    try {
      const response = await apiUtils.approvals.getPendingApprovals({
        type: typeFilter === 'all' ? undefined : typeFilter,
        priority: priorityFilter === 'all' ? undefined : priorityFilter,
        search: searchTerm
      });
      
      if (response.success && response.data) {
        setApprovals(response.data);
      }
    } catch (error) {
      console.error('Failed to load approvals');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (approvalId: string, action: 'approve' | 'reject') => {
    try {
      const response = await apiUtils.approvals.processApproval({
        approval_id: approvalId,
        action,
        comment: approvalComment
      });
      
      if (response.success) {
        // Remove from list or update status
        setApprovals(prev => prev.filter(a => a.id !== approvalId));
        setShowDetails(false);
        setApprovalComment('');
      }
    } catch (error) {
      console.error('Failed to process approval');
    }
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      sale: ShoppingCart,
      money_collection: DollarSign,
      expense: Receipt,
      stock_purchase: Package
    };
    const Icon = icons[type as keyof typeof icons] || Clock;
    return <Icon className="w-4 h-4" />;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      sale: 'text-blue-600 bg-blue-100',
      money_collection: 'text-green-600 bg-green-100',
      expense: 'text-orange-600 bg-orange-100',
      stock_purchase: 'text-purple-600 bg-purple-100'
    };
    return colors[type as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: 'text-red-600 bg-red-100 border-red-200',
      medium: 'text-orange-600 bg-orange-100 border-orange-200',
      low: 'text-green-600 bg-green-100 border-green-200'
    };
    return colors[priority as keyof typeof colors] || 'text-gray-600 bg-gray-100 border-gray-200';
  };

  const filteredApprovals = approvals.filter(approval => {
    const matchesSearch = approval.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         approval.submitted_by.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || approval.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || approval.priority === priorityFilter;
    
    return matchesSearch && matchesType && matchesPriority;
  });

  const approvalMetrics = [
    {
      title: 'Pending Approvals',
      value: approvals.length,
      icon: <Clock className="w-4 h-4" />
    },
    {
      title: 'High Priority',
      value: approvals.filter(a => a.priority === 'high').length,
      icon: <AlertTriangle className="w-4 h-4" />
    },
    {
      title: 'Total Value',
      value: formatCurrency(approvals.reduce((sum, a) => sum + a.amount, 0)),
      icon: <DollarSign className="w-4 h-4" />
    },
    {
      title: 'Avg. Processing Time',
      value: '2.5 hrs',
      icon: <Clock className="w-4 h-4" />
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Approval Center</h1>
            <p className="text-gray-600 mt-1">
              Review and approve pending business transactions
            </p>
          </div>
          
          <Button variant="outline" onClick={loadApprovals}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {approvalMetrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <MetricCard
                title={metric.title}
                value={metric.value}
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
                  placeholder="Search approvals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="sale">Sales</option>
                <option value="money_collection">Money Collections</option>
                <option value="expense">Expenses</option>
                <option value="stock_purchase">Stock Purchases</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Approvals List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="w-20 h-6 bg-gray-200 rounded"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : filteredApprovals.length === 0 ? (
          <Card className="p-12 text-center">
            <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No pending approvals</h3>
            <p className="text-gray-500">
              {searchTerm || typeFilter !== 'all' || priorityFilter !== 'all'
                ? 'Try adjusting your filters or search terms.'
                : 'All caught up! No approvals are currently pending.'
              }
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApprovals.map((approval) => (
              <motion.div
                key={approval.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                layout
              >
                <Card className={`p-6 hover:shadow-md transition-shadow ${
                  approval.priority === 'high' ? 'border-l-4 border-l-red-500' : ''
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(approval.type)}`}>
                        {getTypeIcon(approval.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-semibold text-gray-900">{approval.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(approval.priority)}`}>
                            {approval.priority.toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <User className="w-3 h-3" />
                            <span>{approval.submitted_by}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(approval.submitted_at)}</span>
                          </span>
                          <span className="font-semibold text-green-600">
                            {formatCurrency(approval.amount)}
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-700 mt-1">{approval.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedApproval(approval);
                          setShowDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-green-600 hover:text-green-700"
                        onClick={() => handleApproval(approval.id, 'approve')}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleApproval(approval.id, 'reject')}
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Details Modal */}
        {showDetails && selectedApproval && (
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
                className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl"
              >
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(selectedApproval.type)}`}>
                      {getTypeIcon(selectedApproval.type)}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selectedApproval.title}</h2>
                      <p className="text-sm text-gray-600">Review and approve request</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setShowDetails(false)}>
                    <XCircle className="w-5 h-5" />
                  </Button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Request Details */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Request Details</h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Amount:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(selectedApproval.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Submitted by:</span>
                        <span className="font-medium">{selectedApproval.submitted_by}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span>{formatDate(selectedApproval.submitted_at)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Priority:</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(selectedApproval.priority)}`}>
                          {selectedApproval.priority.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                      {selectedApproval.description}
                    </p>
                  </div>

                  {/* Comment Section */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add Comment (Optional)
                    </label>
                    <textarea
                      value={approvalComment}
                      onChange={(e) => setApprovalComment(e.target.value)}
                      rows={3}
                      placeholder="Add your comments here..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button variant="outline" onClick={() => setShowDetails(false)}>
                      Cancel
                    </Button>
                    <Button 
                      variant="outline"
                      className="text-red-600 hover:text-red-700 border-red-300 hover:border-red-400"
                      onClick={() => handleApproval(selectedApproval.id, 'reject')}
                    >
                      Reject
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleApproval(selectedApproval.id, 'approve')}
                    >
                      Approve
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