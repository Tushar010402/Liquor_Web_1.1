// TypeScript types matching Go backend models

// User roles (matching backend constants)
export type UserRole = 'admin' | 'manager' | 'executive' | 'assistant_manager' | 'salesman' | 'saas_admin';

// Status constants
export type Status = 'pending' | 'approved' | 'rejected' | 'active' | 'inactive' | 'overdue' | 'expired';
export type PaymentMethod = 'cash' | 'card' | 'upi' | 'credit';
export type CostingMethod = 'fifo' | 'lifo' | 'average';

// Base model interface
export interface BaseModel {
  id: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

// Tenant model interface
export interface TenantModel extends BaseModel {
  tenant_id: string;
}

// User Management
export interface User extends TenantModel {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: UserRole;
  custom_role?: string;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  profile_image?: string;
  tenant?: Tenant;
  salesman?: Salesman;
}

export interface Tenant extends BaseModel {
  name: string;
  domain?: string;
  is_active: boolean;
  subscribed_at: string;
  expires_at?: string;
  shops?: Shop[];
  users?: User[];
}

export interface Shop extends TenantModel {
  name: string;
  address?: string;
  phone?: string;
  license_number?: string;
  license_file?: string;
  latitude?: number;
  longitude?: number;
  is_active: boolean;
}

export interface Salesman extends TenantModel {
  user_id: string;
  shop_id: string;
  employee_id?: string;
  name: string;
  phone?: string;
  address?: string;
  certificate_image?: string;
  join_date: string;
  is_active: boolean;
  user?: User;
  shop?: Shop;
}

// Sales Management
export interface DailySalesRecord extends TenantModel {
  record_date: string;
  shop_id: string;
  salesman_id?: string;
  total_sales_amount: number;
  total_cash_amount: number;
  total_card_amount: number;
  total_upi_amount: number;
  total_credit_amount: number;
  status: Status;
  approved_at?: string;
  approved_by_id?: string;
  created_by_id: string;
  notes?: string;
  shop?: Shop;
  salesman?: Salesman;
  created_by?: User;
  approved_by?: User;
  items?: DailySalesItem[];
}

export interface DailySalesItem extends TenantModel {
  daily_sales_record_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  cash_amount: number;
  card_amount: number;
  upi_amount: number;
  credit_amount: number;
  product?: Product;
}

export interface Sale extends TenantModel {
  sale_number: string;
  shop_id: string;
  salesman_id?: string;
  sale_date: string;
  customer_name?: string;
  customer_phone?: string;
  sub_total: number;
  discount_amount: number;
  tax_amount: number;
  total_amount: number;
  paid_amount: number;
  due_amount: number;
  payment_method: PaymentMethod;
  payment_status: string;
  status: Status;
  approved_at?: string;
  approved_by_id?: string;
  created_by_id: string;
  notes?: string;
  parcha_image?: string;
  shop?: Shop;
  salesman?: Salesman;
  items?: SaleItem[];
  payments?: SalePayment[];
}

export interface SaleItem extends TenantModel {
  sale_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  discount_amount: number;
  discount_reason?: string;
  total_price: number;
  stock_batch_id?: string;
  product?: Product;
}

export interface SalePayment extends TenantModel {
  sale_id: string;
  amount: number;
  payment_method: PaymentMethod;
  payment_date: string;
  reference?: string;
  notes?: string;
  bank_reference?: string;
  created_by_id: string;
}

// Inventory Management
export interface Category extends TenantModel {
  name: string;
  description?: string;
  is_active: boolean;
  products?: Product[];
}

export interface Brand extends TenantModel {
  name: string;
  description?: string;
  is_active: boolean;
  products?: Product[];
  brand_pricing?: BrandPricing[];
}

export interface Product extends TenantModel {
  name: string;
  category_id: string;
  brand_id: string;
  size: string;
  alcohol_content?: number;
  description?: string;
  barcode?: string;
  sku?: string;
  is_active: boolean;
  cost_price: number;
  selling_price: number;
  mrp: number;
  category?: Category;
  brand?: Brand;
  stocks?: Stock[];
}

export interface BrandPricing extends TenantModel {
  brand_id: string;
  size: string;
  cost_price: number;
  selling_price: number;
  mrp: number;
  brand?: Brand;
}

export interface Stock extends TenantModel {
  shop_id: string;
  product_id: string;
  quantity: number;
  reserved_quantity: number;
  minimum_level: number;
  maximum_level: number;
  costing_method: CostingMethod;
  average_cost: number;
  last_purchase_price: number;
  last_purchase_date?: string;
  financial_account_code?: string;
  last_reconciled?: string;
  shop?: Shop;
  product?: Product;
  stock_batches?: StockBatch[];
}

export interface StockBatch extends TenantModel {
  stock_id: string;
  product_id: string;
  batch_number: string;
  quantity: number;
  cost_price: number;
  selling_price: number;
  manufacture_date?: string;
  expiry_date?: string;
  purchase_date: string;
  supplier_id?: string;
  stock_purchase_id?: string;
}

export interface StockPurchase extends TenantModel {
  purchase_number: string;
  vendor_id: string;
  shop_id: string;
  purchase_date: string;
  sub_total: number;
  tax_amount: number;
  total_amount: number;
  status: Status;
  received_at?: string;
  notes?: string;
  receipt_no?: string;
  created_by: string;
  vendor?: Vendor;
  shop?: Shop;
  items?: StockPurchaseItem[];
  payments?: any[];
}

export interface StockPurchaseItem extends TenantModel {
  stock_purchase_id: string;
  product_id: string;
  quantity: number;
  unit_cost: number;
  total_cost: number;
  total_price: number;
  batch_number?: string;
  manufacture_date?: string;
  expiry_date?: string;
  product?: Product;
}

// Finance Management
export interface Vendor extends TenantModel {
  name: string;
  contact_person?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  tax_id?: string;
  gst_number?: string;
  pan_number?: string;
  payment_terms?: string;
  credit_limit: number;
  is_active: boolean;
  created_by: string;
  bank_accounts?: VendorBankAccount[];
  transactions?: any[];
}

export interface VendorBankAccount extends TenantModel {
  vendor_id: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  account_holder_name: string;
  branch_code?: string;
  swift_code?: string;
  is_primary: boolean;
  is_default: boolean;
  created_by: string;
}

export interface BankAccount extends TenantModel {
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  account_holder_name: string;
  account_type: string;
  current_balance: number;
  is_active: boolean;
  is_primary: boolean;
  transactions?: BankTransaction[];
}

export interface BankTransaction extends TenantModel {
  bank_account_id: string;
  transaction_type: 'credit' | 'debit';
  amount: number;
  transaction_date: string;
  description: string;
  reference?: string;
  previous_balance: number;
  new_balance: number;
  created_by_id: string;
}

// Assistant Manager Finance (Critical 15-minute workflows)
export interface MoneyCollection extends TenantModel {
  executive_id: string;
  assistant_manager_id: string;
  shop_id: string;
  collection_date: string;
  amount: number;
  collection_type: 'daily_sales' | 'credit_recovery' | 'other';
  description?: string;
  notes?: string;
  collected_at: string;
  submitted_at: string;
  deadline_at: string; // submitted_at + 15 minutes
  approval_deadline: string; // submitted_at + 15 minutes
  status: Status;
  approved_at?: string;
  approved_by_id?: string;
  rejection_reason?: string;
  created_by: string;
  executive?: User;
  assistant_manager?: User;
  shop?: Shop;
  approved_by?: User;
}

export interface Expense extends TenantModel {
  category_id?: string;
  shop_id?: string;
  vendor_id?: string;
  expense_date: string;
  description: string;
  amount: number;
  payment_method: PaymentMethod;
  notes?: string;
  receipt_no?: string;
  bill_number?: string;
  vendor_name?: string;
  status: Status;
  approved_at?: string;
  approved_by_id?: string;
  created_by_id: string;
  category?: ExpenseCategory;
  vendor?: Vendor;
  shop?: Shop;
}

export interface ExpenseCategory extends TenantModel {
  name: string;
  description?: string;
  is_active: boolean;
  created_by: string;
}

// SaaS Management
export interface PricingPlan extends BaseModel {
  name: string;
  display_name: string;
  description?: string;
  price: number;
  currency: string;
  billing_cycle: 'monthly' | 'yearly';
  trial_days: number;
  max_locations: number;
  max_users: number;
  max_products: number;
  features: string[];
  ai_features: string[];
  popular: boolean;
  enterprise: boolean;
  active: boolean;
  sort_order: number;
  razorpay_plan_id?: string;
  yearly_discount: number;
}

export interface Subscription extends BaseModel {
  tenant_id: string;
  plan_id: string;
  status: 'trial' | 'active' | 'suspended' | 'cancelled' | 'expired';
  current_period_start: string;
  current_period_end: string;
  trial_start?: string;
  trial_end?: string;
  cancelled_at?: string;
  ended_at?: string;
  razorpay_customer_id?: string;
  razorpay_subscription_id?: string;
  auto_renew: boolean;
  billing_cycle: 'monthly' | 'yearly';
  amount: number;
  currency: string;
  next_billing_date?: string;
  plan?: PricingPlan;
}

export interface Payment extends BaseModel {
  subscription_id: string;
  invoice_id?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'cancelled' | 'refunded';
  payment_method?: string;
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
  failure_reason?: string;
  processed_at?: string;
  refunded_at?: string;
  refund_amount: number;
  refund_reason?: string;
  description?: string;
}

// API Request/Response types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refresh_token: string;
  user: User;
  expires_at: string;
}

export interface RegisterRequest {
  tenant_name: string;
  username: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface CreateDailySalesRequest {
  record_date: string;
  shop_id: string;
  salesman_id?: string;
  total_sales_amount: number;
  total_cash_amount: number;
  total_card_amount: number;
  total_upi_amount: number;
  total_credit_amount: number;
  notes?: string;
  items: {
    product_id: string;
    quantity: number;
    unit_price: number;
    total_amount: number;
    cash_amount: number;
    card_amount: number;
    upi_amount: number;
    credit_amount: number;
  }[];
}

export interface CreateMoneyCollectionRequest {
  executive_id: string;
  shop_id: string;
  amount: number;
  collection_type: 'daily_sales' | 'credit_recovery' | 'other';
  description?: string;
  notes?: string;
}

export interface ProductFilters {
  category_id?: string;
  brand_id?: string;
  is_active?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface DashboardMetrics {
  total_sales_today: number;
  total_sales_month: number;
  pending_approvals: number;
  low_stock_count: number;
  overdue_collections: number;
  revenue_this_month: number;
  top_selling_products: Array<{
    product: Product;
    quantity_sold: number;
    revenue: number;
  }>;
  recent_activities: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
    user?: User;
  }>;
}

// Component props types
export interface TableColumn<T = any> {
  key: string;
  title: string;
  render?: (value: any, record: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface CountdownTimerProps {
  deadline: string;
  onExpire: () => void;
  urgentThreshold?: number; // minutes
  className?: string;
}

// Form types
export interface FormErrors {
  [key: string]: string | string[];
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

// Navigation types
export interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  requiredRoles?: UserRole[];
  requiredPermissions?: string[];
}

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  content: React.ReactNode;
}