'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X,
  Plus,
  Minus,
  Search,
  Package,
  Calculator,
  Save,
  AlertCircle,
  Trash2,
  User,
  Phone,
  Receipt,
  ShoppingCart
} from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';
import { useSalesStore } from '@/store/app-store';
import { useUIStore } from '@/store/app-store';
import { apiUtils } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  brand: string;
  size: string;
  current_price: number;
  stock_quantity: number;
  category: string;
}

const saleItemSchema = z.object({
  product_id: z.string().min(1, 'Product is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  unit_price: z.number().min(0, 'Price must be positive'),
  discount_amount: z.number().min(0, 'Discount cannot be negative').default(0),
  discount_reason: z.string().optional(),
});

const createSaleSchema = z.object({
  customer_name: z.string().optional(),
  customer_phone: z.string().optional(),
  payment_method: z.enum(['cash', 'card', 'upi', 'credit']),
  items: z.array(saleItemSchema).min(1, 'At least one item is required'),
  notes: z.string().optional(),
});

type CreateSaleFormData = z.infer<typeof createSaleSchema>;

interface CreateSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateSaleModal({ isOpen, onClose }: CreateSaleModalProps) {
  const { user } = useAuthStore();
  const { addDailySales } = useSalesStore();
  const { addToast } = useUIStore();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset
  } = useForm<CreateSaleFormData>({
    resolver: zodResolver(createSaleSchema),
    defaultValues: {
      payment_method: 'cash',
      items: []
    }
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'items'
  });

  const watchedItems = watch('items');

  useEffect(() => {
    if (isOpen) {
      loadProducts();
    }
  }, [isOpen]);

  const loadProducts = async () => {
    try {
      const response = await apiUtils.inventory.getProducts();
      if (response.success && response.data) {
        setProducts(response.data);
      }
    } catch (error) {
      addToast({
        type: 'error',
        message: 'Failed to load products'
      });
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addProductToSale = (product: Product) => {
    const existingIndex = fields.findIndex(item => item.product_id === product.id);
    
    if (existingIndex >= 0) {
      const currentQuantity = watchedItems[existingIndex]?.quantity || 0;
      update(existingIndex, {
        ...watchedItems[existingIndex],
        quantity: currentQuantity + 1
      });
    } else {
      append({
        product_id: product.id,
        quantity: 1,
        unit_price: product.current_price,
        discount_amount: 0,
        discount_reason: ''
      });
      setSelectedProducts([...selectedProducts, product]);
    }
    setSearchTerm('');
  };

  const removeProductFromSale = (index: number) => {
    const removedProduct = selectedProducts[index];
    remove(index);
    setSelectedProducts(selectedProducts.filter(p => p.id !== removedProduct.id));
  };

  const calculateItemTotal = (index: number) => {
    const item = watchedItems[index];
    if (!item) return 0;
    return (item.quantity * item.unit_price) - (item.discount_amount || 0);
  };

  const calculateGrandTotal = () => {
    return watchedItems.reduce((total, _, index) => total + calculateItemTotal(index), 0);
  };

  const calculateTotalDiscount = () => {
    return watchedItems.reduce((total, item) => total + (item.discount_amount || 0), 0);
  };

  const onSubmit = async (data: CreateSaleFormData) => {
    setIsLoading(true);
    try {
      const saleData = {
        ...data,
        total_amount: calculateGrandTotal(),
        total_items: data.items.reduce((sum, item) => sum + item.quantity, 0),
        discount_amount: calculateTotalDiscount(),
        salesman_id: user?.id,
        shop_id: user?.shop_id
      };

      const response = await apiUtils.sales.createSale(saleData);
      
      if (response.success && response.data) {
        addDailySales(response.data);
        addToast({
          type: 'success',
          message: `Sale #${response.data.invoice_number} created successfully`
        });
        handleClose();
      } else {
        addToast({
          type: 'error',
          message: response.error || 'Failed to create sale'
        });
      }
    } catch (error) {
      addToast({
        type: 'error',
        message: 'Network error. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setSelectedProducts([]);
    setSearchTerm('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Receipt className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Create New Sale</h2>
                  <p className="text-sm text-gray-600">Add products and customer details</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {/* Customer Information */}
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Customer Information</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Customer Name (Optional)
                        </label>
                        <input
                          {...register('customer_name')}
                          type="text"
                          placeholder="Enter customer name"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number (Optional)
                        </label>
                        <input
                          {...register('customer_phone')}
                          type="tel"
                          placeholder="Enter phone number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </Card>

                  {/* Product Search */}
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                      <Package className="w-4 h-4" />
                      <span>Add Products</span>
                    </h3>
                    <div className="relative mb-4">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search products by name, brand, or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    
                    {searchTerm && (
                      <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg">
                        {filteredProducts.length === 0 ? (
                          <div className="p-4 text-center text-gray-500">
                            No products found matching "{searchTerm}"
                          </div>
                        ) : (
                          filteredProducts.slice(0, 10).map((product) => (
                            <div
                              key={product.id}
                              onClick={() => addProductToSale(product)}
                              className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-gray-900">
                                    {product.name} - {product.brand}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {product.size} | Stock: {product.stock_quantity}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-semibold text-green-600">
                                    {formatCurrency(product.current_price)}
                                  </p>
                                  <p className="text-xs text-gray-500">{product.category}</p>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </Card>

                  {/* Selected Items */}
                  {fields.length > 0 && (
                    <Card className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                        <ShoppingCart className="w-4 h-4" />
                        <span>Selected Items ({fields.length})</span>
                      </h3>
                      <div className="space-y-4">
                        {fields.map((field, index) => {
                          const product = selectedProducts.find(p => p.id === field.product_id);
                          if (!product) return null;

                          return (
                            <div key={field.id} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">
                                    {product.name} - {product.brand}
                                  </p>
                                  <p className="text-sm text-gray-600">{product.size}</p>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeProductFromSale(index)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    Quantity
                                  </label>
                                  <div className="flex items-center space-x-1">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        const currentQuantity = watchedItems[index]?.quantity || 1;
                                        if (currentQuantity > 1) {
                                          setValue(`items.${index}.quantity`, currentQuantity - 1);
                                        }
                                      }}
                                    >
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                    <input
                                      {...register(`items.${index}.quantity` as const, {
                                        valueAsNumber: true
                                      })}
                                      type="number"
                                      min="1"
                                      max={product.stock_quantity}
                                      className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                                    />
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        const currentQuantity = watchedItems[index]?.quantity || 1;
                                        if (currentQuantity < product.stock_quantity) {
                                          setValue(`items.${index}.quantity`, currentQuantity + 1);
                                        }
                                      }}
                                    >
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                                
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    Unit Price
                                  </label>
                                  <input
                                    {...register(`items.${index}.unit_price` as const, {
                                      valueAsNumber: true
                                    })}
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                                  />
                                </div>
                                
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    Discount
                                  </label>
                                  <input
                                    {...register(`items.${index}.discount_amount` as const, {
                                      valueAsNumber: true
                                    })}
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    placeholder="0.00"
                                    className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                                  />
                                </div>
                                
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    Discount Reason
                                  </label>
                                  <input
                                    {...register(`items.${index}.discount_reason` as const)}
                                    type="text"
                                    placeholder="Optional"
                                    className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-purple-500"
                                  />
                                </div>
                                
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    Total
                                  </label>
                                  <div className="px-2 py-1 bg-gray-100 border border-gray-200 rounded font-semibold text-green-600">
                                    {formatCurrency(calculateItemTotal(index))}
                                  </div>
                                </div>
                              </div>
                              
                              {errors.items?.[index] && (
                                <div className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                                  <AlertCircle className="w-4 h-4" />
                                  <span>Please check the item details</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  )}

                  {/* Payment Method */}
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { value: 'cash', label: 'Cash' },
                        { value: 'card', label: 'Card' },
                        { value: 'upi', label: 'UPI' },
                        { value: 'credit', label: 'Credit' }
                      ].map((method) => (
                        <label key={method.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            {...register('payment_method')}
                            type="radio"
                            value={method.value}
                            className="text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm font-medium text-gray-700">{method.label}</span>
                        </label>
                      ))}
                    </div>
                  </Card>

                  {/* Notes */}
                  <Card className="p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes (Optional)
                    </label>
                    <textarea
                      {...register('notes')}
                      rows={3}
                      placeholder="Add any additional notes..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </Card>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-600">
                      Total Items: {watchedItems.reduce((sum, item) => sum + (item.quantity || 0), 0)}
                    </div>
                    {calculateTotalDiscount() > 0 && (
                      <div className="text-sm text-red-600">
                        Total Discount: {formatCurrency(calculateTotalDiscount())}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Grand Total</div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(calculateGrandTotal())}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-end space-x-3">
                  <Button type="button" variant="outline" onClick={handleClose}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading || fields.length === 0}
                    className="flex items-center space-x-2"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>{isLoading ? 'Creating...' : 'Create Sale'}</span>
                  </Button>
                </div>
                
                {errors.items && (
                  <div className="mt-3 text-sm text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>Please add at least one item to the sale</span>
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}