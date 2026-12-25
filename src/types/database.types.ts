// Database Types for MotoCare Supabase Project
// Reflects discovered schema tables: profiles, vehicles, service_records, fuel_logs, app_content

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MODERATOR' | 'USER';
export type UserStatus = 'active' | 'deactivated' | 'suspended' | 'pending';

export interface Profile {
  id: string; // FK to auth.users.id
  email: string;
  full_name: string | null;
  phone: string | null;
  is_verified?: boolean | null;
  address?: string | null;
  gender?: string | null;
  role: UserRole | string;
  status?: UserStatus;
  fcm_token?: string | null;
  plan_type?: string | null;
  plan_name?: string | null;
  plan_start_date?: string | null;
  plan_expiration_date?: string | null;
  currency_code?: string | null;
  currency_symbol?: string | null;
  subscription_plan?: string | null;
  subscription_status?: string | null;
  subscription_expires_at?: string | null;
  subscription_amount?: number | null;
  subscription_currency?: string | null;
  subscription_country?: string | null;
  last_active_country?: string | null;
  last_active_at?: string | null;
  base_amount?: number | null;
  base_currency?: string | null;
  paid_amount?: number | null;
  paid_currency?: string | null;
  product_id?: string | null;
  purchase_token?: string | null;
  is_pro?: boolean;
  vehicles?: Vehicle[];
  vehicles_count?: number;
  created_at: string;
  updated_at?: string;
}

export interface Vehicle {
  id: string;
  user_id: string; // FK to auth.users.id
  vehicle_type: string;
  vehicle_model?: string;
  vehicle_number?: string | null;
  odometer?: number | null;
  odometer_unit?: string | null;
  fuel_tank_capacity?: number | null;
  avg_daily_distance?: number | null;
  avg_daily_running_time?: number | null;
  created_at: string;
  // Optional compatibility & legacy fields
  brand?: string;
  model?: string;
  year?: number;
  license_plate?: string | null;
  vin?: string | null;
  status?: string;
  owner?: Profile;
}

export interface ServiceRecord {
  id: string;
  user_id: string; // FK to profiles.id
  vehicle_id?: string;
  service_type: string;
  service_category?: string;
  service_date: string;
  notes: string | null;
  odometer?: number | null;
  cost?: number;
  status?: string;
  created_at: string;
  user?: Profile;
  vehicle?: Vehicle;
}

// Alias for backwards-compatibility in components
export type MaintenanceRecord = ServiceRecord;

export interface FuelLog {
  id: string;
  user_id: string; // FK to profiles.id
  vehicle_id?: string;
  fuel_type: string | null;
  liters: number | null;
  price_per_unit: number | null;
  odometer: number | null;
  notes: string | null;
  created_at: string;
  user?: Profile;
}

export interface AppContent {
  id: string;
  content_type: 'privacy_policy' | 'terms_conditions' | 'about_us' | string;
  title: string;
  content: string;
  is_active: boolean;
  version: number;
  created_at: string;
  updated_at?: string;
}

// Admin-specific telemetry types for tables to be created in Phase 2
export interface SubscriptionPricing {
  id: string;
  currency_code: string;
  currency_symbol: string;
  free_price: number;
  standard_price: number;
  premium_price: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  billing_cycle: 'monthly' | 'yearly';
  status: string;
  description: string | null;
  features: string[];
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: string;
  start_date: string;
  expiry_date: string;
  created_at: string;
  user?: Profile;
  plan?: Plan;
}

export interface SubscriptionHistory {
  id: number | string;
  user_id: string;
  plan_key: string;
  plan_name: string;
  purchase_token?: string | null;
  product_id?: string | null;
  payment_gateway?: string | null;
  status?: string | null;
  country?: string | null;
  amount?: number | null;
  currency?: string | null;
  currency_symbol?: string | null;
  paid_amount?: number | null;
  paid_currency?: string | null;
  paid_currency_symbol?: string | null;
  base_amount?: number | null;
  base_currency?: string | null;
  formatted_price?: string | null;
  purchased_at: string;
  expires_at?: string | null;
  user?: Profile;
}

export interface Transaction {
  id: string;
  user_id: string;
  subscription_id: string | null;
  amount: number;
  currency: string;
  payment_method: string;
  status: string;
  reference_id: string | null;
  created_at: string;
  user?: Profile;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  target_audience: 'all' | 'active_users' | 'super_admins';
  status: string;
  sent_at: string;
  created_by: string | null;
  created_at: string;
}

export interface AuditLog {
  id: string;
  admin_id: string | null;
  admin_email: string;
  action: string;
  resource: string;
  resource_id: string | null;
  details: Record<string, unknown>;
  ip_address: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  user_id?: string | null;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'pending' | 'replied' | 'resolved' | string;
  created_at: string;
}

