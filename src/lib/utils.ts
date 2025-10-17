import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isToday, isYesterday, parseISO } from "date-fns";
import type { UserRole, Status, PaymentMethod } from "@/types";

// Class name utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Currency formatting for Indian Rupees
export function formatCurrency(amount: number | string, currency = '₹'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return `${currency}0`;
  
  // Indian number formatting with commas
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  
  return formatter.format(num);
}

// Number formatting without currency symbol
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

// Date formatting utilities
export function formatDate(date: string | Date, formatStr = 'dd/MM/yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'dd/MM/yyyy HH:mm');
}

export function formatTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'HH:mm');
}

export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (isToday(dateObj)) {
    return `Today at ${format(dateObj, 'HH:mm')}`;
  }
  
  if (isYesterday(dateObj)) {
    return `Yesterday at ${format(dateObj, 'HH:mm')}`;
  }
  
  return formatDistanceToNow(dateObj, { addSuffix: true });
}

// Time remaining calculation for 15-minute deadline
export function getTimeRemaining(deadline?: string): string {
  if (!deadline) {
    // Default: assume we have until end of day for money collection
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    const total = endOfDay.getTime() - now.getTime();
    
    const hours = Math.floor(total / (1000 * 60 * 60));
    const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m remaining`;
    } else {
      return `${minutes}m remaining`;
    }
  }
  
  const deadlineTime = new Date(deadline).getTime();
  const now = new Date().getTime();
  const total = deadlineTime - now;
  
  if (total <= 0) {
    return 'Expired';
  }
  
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Time calculation helper for deadline checks
export function getTimeRemainingData(deadline: string): {
  total: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  isUrgent: boolean;
} {
  const deadlineTime = new Date(deadline).getTime();
  const now = new Date().getTime();
  const total = deadlineTime - now;
  
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);
  
  return {
    total,
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
    isExpired: total <= 0,
    isUrgent: total <= 5 * 60 * 1000, // Last 5 minutes
  };
}

// Format time remaining as string
export function formatTimeRemaining(deadline: string): string {
  const { minutes, seconds, isExpired } = getTimeRemainingData(deadline);
  
  if (isExpired) {
    return 'Expired';
  }
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Role-based utilities
export function getRoleDisplayName(role: UserRole): string {
  const roleNames: Record<UserRole, string> = {
    admin: 'Admin',
    manager: 'Manager',
    executive: 'Executive',
    assistant_manager: 'Assistant Manager',
    salesman: 'Salesman',
    saas_admin: 'SaaS Admin',
  };
  
  return roleNames[role] || role;
}

export function getRoleColor(role: UserRole): string {
  const roleColors: Record<UserRole, string> = {
    admin: 'bg-red-100 text-red-800 border-red-200',
    manager: 'bg-purple-100 text-purple-800 border-purple-200',
    executive: 'bg-blue-100 text-blue-800 border-blue-200',
    assistant_manager: 'bg-orange-100 text-orange-800 border-orange-200',
    salesman: 'bg-green-100 text-green-800 border-green-200',
    saas_admin: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  };
  
  return roleColors[role] || 'bg-gray-100 text-gray-800 border-gray-200';
}

export function canUserAccess(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole);
}

// Status utilities
export function getStatusColor(status: Status): string {
  const statusColors: Record<Status, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
    active: 'bg-green-100 text-green-800 border-green-200',
    inactive: 'bg-gray-100 text-gray-800 border-gray-200',
    overdue: 'bg-red-100 text-red-800 border-red-200',
    expired: 'bg-gray-100 text-gray-800 border-gray-200',
  };
  
  return statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
}

export function getStatusDisplayName(status: Status): string {
  const statusNames: Record<Status, string> = {
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    active: 'Active',
    inactive: 'Inactive',
    overdue: 'Overdue',
    expired: 'Expired',
  };
  
  return statusNames[status] || status;
}

// Payment method utilities
export function getPaymentMethodDisplayName(method: PaymentMethod): string {
  const methodNames: Record<PaymentMethod, string> = {
    cash: 'Cash',
    card: 'Card',
    upi: 'UPI',
    credit: 'Credit',
  };
  
  return methodNames[method] || method;
}

export function getPaymentMethodColor(method: PaymentMethod): string {
  const methodColors: Record<PaymentMethod, string> = {
    cash: 'bg-green-100 text-green-800',
    card: 'bg-blue-100 text-blue-800',
    upi: 'bg-purple-100 text-purple-800',
    credit: 'bg-orange-100 text-orange-800',
  };
  
  return methodColors[method] || 'bg-gray-100 text-gray-800';
}

// Validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[6-9]\d{9}$/; // Indian mobile number format
  return phoneRegex.test(phone);
}

export function validateGST(gst: string): boolean {
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstRegex.test(gst);
}

export function validatePAN(pan: string): boolean {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan);
}

// String utilities
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Array utilities
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const group = String(item[key]);
    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}

export function sortBy<T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    
    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}

// Local storage utilities
export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
}

export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
}

export function removeFromStorage(key: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage key "${key}":`, error);
  }
}

// URL utilities
export function buildUrl(base: string, path: string, params?: Record<string, any>): string {
  const url = new URL(path, base);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }
  
  return url.toString();
}

// File utilities
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}

// Error handling utilities
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unknown error occurred';
}

// Debounce utility
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle utility
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Business logic utilities
export function calculateDailySalesTotal(items: any[]): {
  totalAmount: number;
  cashAmount: number;
  cardAmount: number;
  upiAmount: number;
  creditAmount: number;
} {
  return items.reduce((totals, item) => ({
    totalAmount: totals.totalAmount + (item.total_amount || 0),
    cashAmount: totals.cashAmount + (item.cash_amount || 0),
    cardAmount: totals.cardAmount + (item.card_amount || 0),
    upiAmount: totals.upiAmount + (item.upi_amount || 0),
    creditAmount: totals.creditAmount + (item.credit_amount || 0),
  }), {
    totalAmount: 0,
    cashAmount: 0,
    cardAmount: 0,
    upiAmount: 0,
    creditAmount: 0,
  });
}

export function validateDailySalesData(data: any): string[] {
  const errors: string[] = [];
  
  if (!data.record_date) {
    errors.push('Record date is required');
  }
  
  if (!data.shop_id) {
    errors.push('Shop selection is required');
  }
  
  if (!data.items || data.items.length === 0) {
    errors.push('At least one product item is required');
  }
  
  const totals = calculateDailySalesTotal(data.items || []);
  const expectedTotal = data.total_sales_amount || 0;
  
  if (Math.abs(totals.totalAmount - expectedTotal) > 0.01) {
    errors.push('Item totals do not match the total sales amount');
  }
  
  const paymentTotal = (data.total_cash_amount || 0) + 
                      (data.total_card_amount || 0) + 
                      (data.total_upi_amount || 0) + 
                      (data.total_credit_amount || 0);
                      
  if (Math.abs(paymentTotal - expectedTotal) > 0.01) {
    errors.push('Payment method totals do not match the total sales amount');
  }
  
  return errors;
}

// Permission utilities
export function hasPermission(userRole: UserRole, requiredPermissions: string[]): boolean {
  // Define role-based permissions
  const rolePermissions: Record<UserRole, string[]> = {
    saas_admin: ['*'], // All permissions
    admin: [
      'manage_users', 'manage_shops', 'approve_sales', 'approve_returns',
      'approve_money_collection', 'manage_inventory', 'manage_finance',
      'view_reports', 'manage_settings'
    ],
    manager: [
      'approve_sales', 'approve_returns', 'approve_money_collection',
      'manage_inventory', 'manage_users', 'view_reports'
    ],
    executive: [
      'view_sales', 'approve_money_collection', 'view_finance', 'view_reports'
    ],
    assistant_manager: [
      'create_money_collection', 'manage_expenses', 'verify_stock', 'view_sales'
    ],
    salesman: [
      'create_sales', 'create_daily_sales', 'view_inventory', 'view_own_sales'
    ]
  };
  
  const userPermissions = rolePermissions[userRole] || [];
  
  // SaaS admin has all permissions
  if (userPermissions.includes('*')) {
    return true;
  }
  
  // Check if user has all required permissions
  return requiredPermissions.every(permission => 
    userPermissions.includes(permission)
  );
}