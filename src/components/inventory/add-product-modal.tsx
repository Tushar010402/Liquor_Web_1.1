'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Package, 
  Save, 
  Tag,
  DollarSign,
  Hash,
  Ruler,
  Building2,
  AlertCircle,
  CheckCircle,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiUtils } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface Brand {
  id: string;
  name: string;
  manufacturer?: string;
}

interface Category {
  id: string;
  name: string;
  description?: string;
}

interface ProductData {
  name: string;
  brand_id: string;
  category_id: string;
  size: string;
  current_price: number;
  cost_price: number;
  min_stock_level: number;
  max_stock_level: number;
  sku?: string;
  barcode?: string;
  description?: string;
  is_active: boolean;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (product: any) => void;
  product?: any; // For editing existing products
}

export default function AddProductModal({ isOpen, onClose, onSuccess, product }: Props) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState<ProductData>({
    name: '',
    brand_id: '',
    category_id: '',
    size: '',
    current_price: 0,
    cost_price: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    sku: '',
    barcode: '',
    description: '',
    is_active: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      loadData();
      if (product) {
        setFormData({
          name: product.name || '',
          brand_id: product.brand_id || '',
          category_id: product.category_id || '',
          size: product.size || '',
          current_price: product.current_price || 0,
          cost_price: product.cost_price || 0,
          min_stock_level: product.min_stock_level || 10,
          max_stock_level: product.max_stock_level || 100,
          sku: product.sku || '',
          barcode: product.barcode || '',
          description: product.description || '',
          is_active: product.is_active ?? true,
        });
      } else {
        // Reset form for new product
        setFormData({
          name: '',
          brand_id: '',
          category_id: '',
          size: '',
          current_price: 0,
          cost_price: 0,
          min_stock_level: 10,
          max_stock_level: 100,
          sku: '',
          barcode: '',
          description: '',
          is_active: true,
        });
      }
      setErrors({});
    }
  }, [isOpen, product]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load brands and categories from API
      // For now, using placeholder data
      setBrands([
        { id: '1', name: 'Johnnie Walker', manufacturer: 'Diageo' },
        { id: '2', name: 'Jack Daniels', manufacturer: 'Brown-Forman' },
        { id: '3', name: 'Chivas Regal', manufacturer: 'Pernod Ricard' },
        { id: '4', name: 'Jameson', manufacturer: 'Irish Distillers' },
        { id: '5', name: 'Absolut', manufacturer: 'Pernod Ricard' },
      ]);
      
      setCategories([
        { id: '1', name: 'Whiskey', description: 'Whiskey and Whisky products' },
        { id: '2', name: 'Vodka', description: 'Vodka products' },
        { id: '3', name: 'Rum', description: 'Rum products' },
        { id: '4', name: 'Gin', description: 'Gin products' },
        { id: '5', name: 'Beer', description: 'Beer and Lager products' },
        { id: '6', name: 'Wine', description: 'Wine products' },
      ]);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof ProductData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.brand_id) {
      newErrors.brand_id = 'Brand is required';
    }

    if (!formData.category_id) {
      newErrors.category_id = 'Category is required';
    }

    if (!formData.size.trim()) {
      newErrors.size = 'Size is required';
    }

    if (formData.current_price <= 0) {
      newErrors.current_price = 'Current price must be greater than 0';
    }

    if (formData.cost_price <= 0) {
      newErrors.cost_price = 'Cost price must be greater than 0';
    }

    if (formData.min_stock_level < 0) {
      newErrors.min_stock_level = 'Minimum stock level cannot be negative';
    }

    if (formData.max_stock_level <= formData.min_stock_level) {
      newErrors.max_stock_level = 'Maximum stock level must be greater than minimum';
    }

    if (formData.current_price <= formData.cost_price) {
      newErrors.current_price = 'Selling price should be higher than cost price';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      const response = product 
        ? await apiUtils.inventory.updateProduct(product.id, formData)
        : await apiUtils.inventory.createProduct(formData);
      
      if (response.success) {
        onSuccess?.(response.data);
        onClose();
      } else {
        alert(`Failed to save: ${response.error}`);
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const getMarginPercentage = (): number => {
    if (formData.cost_price > 0 && formData.current_price > 0) {
      return ((formData.current_price - formData.cost_price) / formData.current_price * 100);
    }
    return 0;
  };

  const getSelectedBrand = () => brands.find(b => b.id === formData.brand_id);
  const getSelectedCategory = () => categories.find(c => c.id === formData.category_id);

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
          className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {product ? 'Update Product' : 'Add New Product'}
                  </h2>
                  <p className="text-blue-100">Create comprehensive product details</p>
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

          {/* Form */}
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Basic Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Basic Information</h3>
                
                {/* Product Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name *
                  </label>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter product name"
                      required
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Brand */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand *
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <select
                      value={formData.brand_id}
                      onChange={(e) => updateFormData('brand_id', e.target.value)}
                      className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.brand_id ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    >
                      <option value="">Select Brand...</option>
                      {brands.map(brand => (
                        <option key={brand.id} value={brand.id}>
                          {brand.name} {brand.manufacturer && `(${brand.manufacturer})`}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.brand_id && <p className="text-red-500 text-xs mt-1">{errors.brand_id}</p>}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <select
                      value={formData.category_id}
                      onChange={(e) => updateFormData('category_id', e.target.value)}
                      className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.category_id ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    >
                      <option value="">Select Category...</option>
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id}</p>}
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size/Volume *
                  </label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={formData.size}
                      onChange={(e) => updateFormData('size', e.target.value)}
                      className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.size ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="e.g., 750ml, 1L, 330ml"
                      required
                    />
                  </div>
                  {errors.size && <p className="text-red-500 text-xs mt-1">{errors.size}</p>}
                </div>

                {/* SKU and Barcode */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SKU
                    </label>
                    <input
                      type="text"
                      value={formData.sku || ''}
                      onChange={(e) => updateFormData('sku', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Product SKU"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Barcode
                    </label>
                    <input
                      type="text"
                      value={formData.barcode || ''}
                      onChange={(e) => updateFormData('barcode', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Barcode"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column - Pricing & Stock */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Pricing & Stock</h3>
                
                {/* Pricing */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cost Price *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.cost_price || ''}
                        onChange={(e) => updateFormData('cost_price', parseFloat(e.target.value) || 0)}
                        className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.cost_price ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="0.00"
                        required
                      />
                    </div>
                    {errors.cost_price && <p className="text-red-500 text-xs mt-1">{errors.cost_price}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Selling Price *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.current_price || ''}
                        onChange={(e) => updateFormData('current_price', parseFloat(e.target.value) || 0)}
                        className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.current_price ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="0.00"
                        required
                      />
                    </div>
                    {errors.current_price && <p className="text-red-500 text-xs mt-1">{errors.current_price}</p>}
                  </div>
                </div>

                {/* Margin Display */}
                {formData.cost_price > 0 && formData.current_price > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-green-800">Profit Margin:</span>
                      <span className="text-lg font-bold text-green-600">
                        {getMarginPercentage().toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-sm text-green-700 mt-1">
                      Profit: {formatCurrency(formData.current_price - formData.cost_price)}
                    </div>
                  </div>
                )}

                {/* Stock Levels */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Min Stock Level *
                    </label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        min="0"
                        value={formData.min_stock_level || ''}
                        onChange={(e) => updateFormData('min_stock_level', parseInt(e.target.value) || 0)}
                        className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.min_stock_level ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="10"
                        required
                      />
                    </div>
                    {errors.min_stock_level && <p className="text-red-500 text-xs mt-1">{errors.min_stock_level}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Stock Level *
                    </label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        min="1"
                        value={formData.max_stock_level || ''}
                        onChange={(e) => updateFormData('max_stock_level', parseInt(e.target.value) || 0)}
                        className={`pl-10 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.max_stock_level ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="100"
                        required
                      />
                    </div>
                    {errors.max_stock_level && <p className="text-red-500 text-xs mt-1">{errors.max_stock_level}</p>}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => updateFormData('description', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Product description..."
                  />
                </div>

                {/* Active Status */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => updateFormData('is_active', e.target.checked)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                    Product is active for sales
                  </label>
                </div>
              </div>
            </div>

            {/* Product Preview */}
            {formData.name && formData.brand_id && (
              <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Product Preview</h4>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Package className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900">
                      {getSelectedBrand()?.name} {formData.name} ({formData.size})
                    </h5>
                    <p className="text-sm text-gray-600">{getSelectedCategory()?.name}</p>
                    <p className="text-lg font-bold text-green-600">{formatCurrency(formData.current_price)}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between p-6 border-t bg-gray-50">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>All required fields validated</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving || !formData.name || !formData.brand_id}
                className="flex items-center space-x-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{product ? 'Update' : 'Create'} Product</span>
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