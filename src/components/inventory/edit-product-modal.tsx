'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Package, 
  Save, 
  Calculator,
  AlertCircle,
  TrendingUp,
  DollarSign,
  BarChart3,
  Trash2
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { apiUtils } from '@/lib/api';

interface Product {
  id: string;
  name: string;
  brand: string;
  size: string;
  category: string;
  current_price: number;
  cost_price: number;
  stock_quantity: number;
  min_stock_level: number;
  max_stock_level: number;
  status: 'active' | 'inactive' | 'discontinued';
  last_updated?: string;
}

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (product: Product) => void;
  product: Product;
}

const productSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters'),
  brand: z.string().min(1, 'Brand is required'),
  size: z.string().min(1, 'Size is required'),
  category: z.string().min(1, 'Category is required'),
  cost_price: z.number().min(0.01, 'Cost price must be greater than 0'),
  current_price: z.number().min(0.01, 'Selling price must be greater than 0'),
  stock_quantity: z.number().min(0, 'Stock quantity cannot be negative'),
  min_stock_level: z.number().min(0, 'Minimum stock level cannot be negative'),
  max_stock_level: z.number().min(1, 'Maximum stock level must be at least 1'),
  status: z.enum(['active', 'inactive', 'discontinued']),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function EditProductModal({ isOpen, onClose, onSuccess, product }: EditProductModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product.name,
      brand: product.brand,
      size: product.size,
      category: product.category,
      cost_price: product.cost_price,
      current_price: product.current_price,
      stock_quantity: product.stock_quantity,
      min_stock_level: product.min_stock_level,
      max_stock_level: product.max_stock_level,
      status: product.status,
    }
  });

  const formData = watch();

  useEffect(() => {
    if (isOpen && product) {
      reset({
        name: product.name,
        brand: product.brand,
        size: product.size,
        category: product.category,
        cost_price: product.cost_price,
        current_price: product.current_price,
        stock_quantity: product.stock_quantity,
        min_stock_level: product.min_stock_level,
        max_stock_level: product.max_stock_level,
        status: product.status,
      });
    }
  }, [isOpen, product, reset]);

  const getMarginPercentage = (): number => {
    if (formData.cost_price > 0 && formData.current_price > 0) {
      return ((formData.current_price - formData.cost_price) / formData.current_price * 100);
    }
    return 0;
  };

  const getMarginAmount = (): number => {
    if (formData.cost_price > 0 && formData.current_price > 0) {
      return formData.current_price - formData.cost_price;
    }
    return 0;
  };

  const getStockStatus = () => {
    if (formData.stock_quantity <= 0) {
      return { status: 'critical', label: 'Out of Stock', color: 'text-red-600 bg-red-100' };
    } else if (formData.stock_quantity <= formData.min_stock_level) {
      return { status: 'warning', label: 'Low Stock', color: 'text-orange-600 bg-orange-100' };
    } else if (formData.stock_quantity >= formData.max_stock_level) {
      return { status: 'info', label: 'Overstock', color: 'text-blue-600 bg-blue-100' };
    } else {
      return { status: 'good', label: 'Normal Stock', color: 'text-green-600 bg-green-100' };
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setSubmitError(null);
      onClose();
    }
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await apiUtils.inventory.updateProduct(product.id, {
        ...data,
        id: product.id,
      });

      if (response.success) {
        onSuccess(response.data);
        handleClose();
      } else {
        setSubmitError(response.error || 'Failed to update product');
      }
    } catch (error) {
      console.error('Update product error:', error);
      setSubmitError('Failed to update product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await apiUtils.inventory.deleteProduct(product.id);

      if (response.success) {
        onSuccess({ ...product, status: 'discontinued' }); // Signal deletion
        handleClose();
      } else {
        setSubmitError(response.error || 'Failed to delete product');
      }
    } catch (error) {
      console.error('Delete product error:', error);
      setSubmitError('Failed to delete product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stockStatus = getStockStatus();
  const marginPercentage = getMarginPercentage();
  const marginAmount = getMarginAmount();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                <div className="flex items-center space-x-3">
                  <Package className="w-6 h-6" />
                  <div>
                    <h2 className="text-xl font-bold">Edit Product</h2>
                    <p className="text-purple-100 text-sm">Update product details and stock levels</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDelete}
                    className="text-red-200 hover:text-red-100 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClose}
                    className="text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Error Alert */}
                  {submitError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="text-red-800 font-medium">Error</h4>
                        <p className="text-red-700 text-sm mt-1">{submitError}</p>
                      </div>
                    </div>
                  )}

                  {/* Quick Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <DollarSign className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="text-sm text-green-600 font-medium">Profit Margin</p>
                          <p className="text-2xl font-bold text-green-700">
                            {marginPercentage.toFixed(1)}%
                          </p>
                          <p className="text-xs text-green-600">₹{marginAmount.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>

                    <div className={`rounded-lg p-4 ${
                      stockStatus.status === 'critical' ? 'bg-red-50' :
                      stockStatus.status === 'warning' ? 'bg-orange-50' :
                      stockStatus.status === 'info' ? 'bg-blue-50' : 'bg-green-50'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <BarChart3 className={`w-8 h-8 ${
                          stockStatus.status === 'critical' ? 'text-red-600' :
                          stockStatus.status === 'warning' ? 'text-orange-600' :
                          stockStatus.status === 'info' ? 'text-blue-600' : 'text-green-600'
                        }`} />
                        <div>
                          <p className={`text-sm font-medium ${
                            stockStatus.status === 'critical' ? 'text-red-600' :
                            stockStatus.status === 'warning' ? 'text-orange-600' :
                            stockStatus.status === 'info' ? 'text-blue-600' : 'text-green-600'
                          }`}>{stockStatus.label}</p>
                          <p className={`text-2xl font-bold ${
                            stockStatus.status === 'critical' ? 'text-red-700' :
                            stockStatus.status === 'warning' ? 'text-orange-700' :
                            stockStatus.status === 'info' ? 'text-blue-700' : 'text-green-700'
                          }`}>
                            {formData.stock_quantity}
                          </p>
                          <p className={`text-xs ${
                            stockStatus.status === 'critical' ? 'text-red-600' :
                            stockStatus.status === 'warning' ? 'text-orange-600' :
                            stockStatus.status === 'info' ? 'text-blue-600' : 'text-green-600'
                          }`}>units</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="w-8 h-8 text-purple-600" />
                        <div>
                          <p className="text-sm text-purple-600 font-medium">Stock Value</p>
                          <p className="text-2xl font-bold text-purple-700">
                            ₹{(formData.stock_quantity * formData.cost_price).toFixed(2)}
                          </p>
                          <p className="text-xs text-purple-600">at cost price</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Product Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                        Product Information
                      </h3>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Product Name *
                        </label>
                        <input
                          {...register('name')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Enter product name"
                        />
                        {errors.name && (
                          <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Brand *
                          </label>
                          <input
                            {...register('brand')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Brand name"
                          />
                          {errors.brand && (
                            <p className="text-red-600 text-sm mt-1">{errors.brand.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Size *
                          </label>
                          <input
                            {...register('size')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="e.g., 750ml"
                          />
                          {errors.size && (
                            <p className="text-red-600 text-sm mt-1">{errors.size.message}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category *
                        </label>
                        <select
                          {...register('category')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select category</option>
                          <option value="whisky">Whisky</option>
                          <option value="vodka">Vodka</option>
                          <option value="rum">Rum</option>
                          <option value="gin">Gin</option>
                          <option value="brandy">Brandy</option>
                          <option value="beer">Beer</option>
                          <option value="wine">Wine</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.category && (
                          <p className="text-red-600 text-sm mt-1">{errors.category.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Status *
                        </label>
                        <select
                          {...register('status')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="discontinued">Discontinued</option>
                        </select>
                        {errors.status && (
                          <p className="text-red-600 text-sm mt-1">{errors.status.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Pricing & Stock */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                        Pricing & Stock
                      </h3>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Cost Price * <span className="text-xs text-gray-500">(₹)</span>
                          </label>
                          <input
                            {...register('cost_price', { valueAsNumber: true })}
                            type="number"
                            step="0.01"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="0.00"
                          />
                          {errors.cost_price && (
                            <p className="text-red-600 text-sm mt-1">{errors.cost_price.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Selling Price * <span className="text-xs text-gray-500">(₹)</span>
                          </label>
                          <input
                            {...register('current_price', { valueAsNumber: true })}
                            type="number"
                            step="0.01"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="0.00"
                          />
                          {errors.current_price && (
                            <p className="text-red-600 text-sm mt-1">{errors.current_price.message}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Current Stock *
                        </label>
                        <input
                          {...register('stock_quantity', { valueAsNumber: true })}
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="0"
                        />
                        {errors.stock_quantity && (
                          <p className="text-red-600 text-sm mt-1">{errors.stock_quantity.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Min Stock Level *
                          </label>
                          <input
                            {...register('min_stock_level', { valueAsNumber: true })}
                            type="number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="0"
                          />
                          {errors.min_stock_level && (
                            <p className="text-red-600 text-sm mt-1">{errors.min_stock_level.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Max Stock Level *
                          </label>
                          <input
                            {...register('max_stock_level', { valueAsNumber: true })}
                            type="number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="100"
                          />
                          {errors.max_stock_level && (
                            <p className="text-red-600 text-sm mt-1">{errors.max_stock_level.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleClose}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Updating...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Save className="w-4 h-4" />
                          <span>Update Product</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}