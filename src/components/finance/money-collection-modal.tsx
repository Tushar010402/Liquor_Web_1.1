'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  DollarSign, 
  Clock, 
  AlertTriangle, 
  Save, 
  User,
  Building,
  CreditCard,
  Wallet,
  CheckCircle,
  Timer,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiUtils } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface MoneyCollection {
  id?: string;
  executive_id: string;
  shop_id?: string;
  amount: number;
  payment_method: 'cash' | 'card' | 'mixed';
  cash_amount?: number;
  card_amount?: number;
  notes?: string;
  created_at?: string;
  deadline_at?: string;
  status: 'pending' | 'approved' | 'overdue';
}

interface Executive {
  id: string;
  name: string;
  email: string;
}

interface Shop {
  id: string;
  name: string;
  address: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (collection: MoneyCollection) => void;
  collection?: MoneyCollection; // For editing existing collections
}

export default function MoneyCollectionModal({ isOpen, onClose, onSuccess, collection }: Props) {
  const [executives, setExecutives] = useState<Executive[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 minutes in seconds
  const [showDeadline, setShowDeadline] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState<MoneyCollection>({
    executive_id: '',
    shop_id: '',
    amount: 0,
    payment_method: 'cash',
    cash_amount: 0,
    card_amount: 0,
    notes: '',
    status: 'pending',
  });

  useEffect(() => {
    if (isOpen) {
      loadData();
      if (collection) {
        setFormData(collection);
        // Calculate time remaining if collection exists
        if (collection.deadline_at) {
          const deadline = new Date(collection.deadline_at);
          const now = new Date();
          const secondsLeft = Math.max(0, Math.floor((deadline.getTime() - now.getTime()) / 1000));
          setTimeLeft(secondsLeft);
          setShowDeadline(true);
        }
      } else {
        // Reset form for new collection
        setFormData({
          executive_id: '',
          shop_id: '',
          amount: 0,
          payment_method: 'cash',
          cash_amount: 0,
          card_amount: 0,
          notes: '',
          status: 'pending',
        });
        setTimeLeft(900); // Reset to 15 minutes
        setShowDeadline(false);
      }
    }
  }, [isOpen, collection]);

  // Countdown timer effect
  useEffect(() => {
    if (showDeadline && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            // Time expired - mark as overdue
            setFormData(prev => ({ ...prev, status: 'overdue' }));
            clearInterval(timer);
          }
          return Math.max(0, newTime);
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showDeadline, timeLeft]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load executives and shops - using placeholder for now
      // In real app, these would come from the API
      setExecutives([
        { id: '1', name: 'John Executive', email: 'john@example.com' },
        { id: '2', name: 'Sarah Manager', email: 'sarah@example.com' },
      ]);
      
      setShops([
        { id: '1', name: 'Main Store', address: '123 Main Street' },
        { id: '2', name: 'Downtown Branch', address: '456 Downtown Ave' },
      ]);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof MoneyCollection, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-calculate amounts based on payment method
      if (field === 'amount' || field === 'payment_method') {
        if (newData.payment_method === 'cash') {
          newData.cash_amount = newData.amount;
          newData.card_amount = 0;
        } else if (newData.payment_method === 'card') {
          newData.cash_amount = 0;
          newData.card_amount = newData.amount;
        } else if (newData.payment_method === 'mixed') {
          // Keep existing split or default to equal split
          if (newData.cash_amount === 0 && newData.card_amount === 0) {
            newData.cash_amount = newData.amount / 2;
            newData.card_amount = newData.amount / 2;
          }
        }
      }
      
      // Ensure cash + card = total for mixed payments
      if (field === 'cash_amount' && newData.payment_method === 'mixed') {
        newData.card_amount = Math.max(0, newData.amount - value);
      } else if (field === 'card_amount' && newData.payment_method === 'mixed') {
        newData.cash_amount = Math.max(0, newData.amount - value);
      }
      
      return newData;
    });
  };

  const handleSave = async () => {
    if (!formData.executive_id || formData.amount <= 0) {
      alert('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      const response = collection 
        ? await apiUtils.finance.updateMoneyCollection(collection.id!, formData)
        : await apiUtils.finance.createMoneyCollection(formData);
      
      if (response.success) {
        onSuccess?.(response.data);
        onClose();
        
        // Start countdown if this is a new collection
        if (!collection) {
          setShowDeadline(true);
          setTimeLeft(900); // 15 minutes
        }
      } else {
        alert(`Failed to save: ${response.error}`);
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save money collection');
    } finally {
      setSaving(false);
    }
  };

  const formatTimeLeft = (seconds: number): string => {
    if (seconds <= 0) return 'EXPIRED';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getUrgencyColor = (seconds: number): string => {
    if (seconds <= 300) return 'text-red-600'; // Last 5 minutes
    if (seconds <= 600) return 'text-orange-600'; // Last 10 minutes
    return 'text-green-600';
  };

  const getUrgencyBg = (seconds: number): string => {
    if (seconds <= 300) return 'bg-red-50 border-red-200'; // Last 5 minutes
    if (seconds <= 600) return 'bg-orange-50 border-orange-200'; // Last 10 minutes
    return 'bg-green-50 border-green-200';
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {collection ? 'Update' : 'Record'} Money Collection
                  </h2>
                  <p className="text-green-100">15-minute approval deadline enforced</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white hover:bg-opacity-20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Countdown Timer */}
          {showDeadline && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className={`p-4 border-b ${getUrgencyBg(timeLeft)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Timer className={`w-5 h-5 ${getUrgencyColor(timeLeft)}`} />
                  <div>
                    <p className={`font-semibold ${getUrgencyColor(timeLeft)}`}>
                      {timeLeft <= 300 ? 'URGENT: ' : ''}Approval Deadline
                    </p>
                    <p className="text-sm text-gray-600">
                      {timeLeft > 0 ? 'Must be approved within' : 'Collection has expired'}
                    </p>
                  </div>
                </div>
                <div className={`text-2xl font-mono font-bold ${getUrgencyColor(timeLeft)}`}>
                  {formatTimeLeft(timeLeft)}
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  className={`h-full ${
                    timeLeft <= 300 
                      ? 'bg-red-500' 
                      : timeLeft <= 600 
                        ? 'bg-orange-500' 
                        : 'bg-green-500'
                  }`}
                  initial={{ width: '100%' }}
                  animate={{ width: `${(timeLeft / 900) * 100}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </motion.div>
          )}

          {/* Form */}
          <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
            {/* Executive Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Executive *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={formData.executive_id}
                  onChange={(e) => updateFormData('executive_id', e.target.value)}
                  className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Executive...</option>
                  {executives.map(exec => (
                    <option key={exec.id} value={exec.id}>
                      {exec.name} ({exec.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Shop Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Shop
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={formData.shop_id || ''}
                  onChange={(e) => updateFormData('shop_id', e.target.value)}
                  className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select Shop...</option>
                  {shops.map(shop => (
                    <option key={shop.id} value={shop.id}>
                      {shop.name} - {shop.address}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Amount *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount || ''}
                  onChange={(e) => updateFormData('amount', parseFloat(e.target.value) || 0)}
                  className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Method *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'cash', label: 'Cash Only', icon: Wallet },
                  { value: 'card', label: 'Card Only', icon: CreditCard },
                  { value: 'mixed', label: 'Mixed', icon: DollarSign },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => updateFormData('payment_method', value)}
                    className={`p-3 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
                      formData.payment_method === value
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-green-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Split for Mixed */}
            {formData.payment_method === 'mixed' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cash Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max={formData.amount}
                    value={formData.cash_amount || ''}
                    onChange={(e) => updateFormData('cash_amount', parseFloat(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max={formData.amount}
                    value={formData.card_amount || ''}
                    onChange={(e) => updateFormData('card_amount', parseFloat(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes || ''}
                onChange={(e) => updateFormData('notes', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                rows={3}
                placeholder="Add any notes about this collection..."
              />
            </div>

            {/* Summary */}
            {formData.amount > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-3">Collection Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-medium">{formatCurrency(formData.amount)}</span>
                  </div>
                  {formData.payment_method === 'mixed' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cash:</span>
                        <span className="font-medium">{formatCurrency(formData.cash_amount || 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Card:</span>
                        <span className="font-medium">{formatCurrency(formData.card_amount || 0)}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Deadline:</span>
                    <span className="font-medium text-red-600">15 minutes from creation</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between p-6 border-t bg-gray-50">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <span>Collections must be approved within 15 minutes</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving || !formData.executive_id || formData.amount <= 0}
                className={`flex items-center space-x-2 ${
                  timeLeft <= 300 && showDeadline ? 'bg-red-600 hover:bg-red-700' : ''
                }`}
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{collection ? 'Update' : 'Record'} Collection</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}