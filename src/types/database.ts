export type UserRole = 'admin' | 'manager' | 'server' | 'kitchen' | 'cashier';

export type OrderType = 'dine_in' | 'takeout' | 'delivery';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded';

export type PaymentMethod = 'cash' | 'card' | 'mobile' | 'loyalty_points';

export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning';

export type OrderItemStatus = 'pending' | 'preparing' | 'ready' | 'served';

export interface Organization {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: Record<string, any> | null;
  settings: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Location {
  id: string;
  organization_id: string;
  name: string;
  address: Record<string, any> | null;
  phone: string | null;
  timezone: string;
  is_active: boolean;
  settings: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  organization_id: string;
  location_id: string | null;
  email: string;
  full_name: string;
  role: UserRole;
  pin_code: string | null;
  is_active: boolean;
  permissions: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  location_id: string;
  name: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  location_id: string;
  category_id: string;
  name: string;
  description: string | null;
  base_price: number;
  cost_price: number | null;
  image_url: string | null;
  is_available: boolean;
  preparation_time: number;
  calories: number | null;
  allergens: string[] | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Modifier {
  id: string;
  location_id: string;
  name: string;
  type: 'single' | 'multiple';
  required: boolean;
  display_order: number;
  created_at: string;
}

export interface ModifierOption {
  id: string;
  modifier_id: string;
  name: string;
  price_adjustment: number;
  is_available: boolean;
  display_order: number;
  created_at: string;
}

export interface Table {
  id: string;
  location_id: string;
  table_number: string;
  capacity: number;
  section: string | null;
  status: TableStatus;
  current_order_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  location_id: string;
  table_id: string | null;
  order_number: string;
  order_type: OrderType;
  status: OrderStatus;
  customer_id: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  customer_address: Record<string, any> | null;
  server_id: string;
  subtotal: number;
  tax_amount: number;
  discount_amount: number;
  tip_amount: number;
  total_amount: number;
  payment_status: PaymentStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  status: OrderItemStatus;
  special_instructions: string | null;
  sent_to_kitchen_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItemModifier {
  id: string;
  order_item_id: string;
  modifier_option_id: string;
  price_adjustment: number;
  created_at: string;
}

export interface Payment {
  id: string;
  order_id: string;
  payment_method: PaymentMethod;
  amount: number;
  status: string;
  stripe_payment_intent_id: string | null;
  processed_by: string;
  processed_at: string;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  location_id: string;
  name: string;
  unit: string;
  current_quantity: number;
  reorder_level: number;
  reorder_quantity: number;
  unit_cost: number | null;
  supplier_name: string | null;
  last_restocked_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  organization_id: string;
  email: string | null;
  phone: string | null;
  full_name: string;
  loyalty_points: number;
  total_orders: number;
  total_spent: number;
  preferences: Record<string, any>;
  created_at: string;
  updated_at: string;
}
