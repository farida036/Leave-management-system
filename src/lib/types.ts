// ─── Core Types ─────────────────────────────────────────

export type UserRole = 'hr_admin' | 'manager' | 'employee';
export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
export type InviteStatus = 'pending' | 'accepted' | 'expired';

export interface Company {
  id: string;
  name: string;
  slug: string;
  timezone: string;
  work_week_mask: string; // 7-char binary e.g. "1111100"
  fiscal_year_start_month: number;
  logo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  company_id: string;
  email: string;
  full_name: string;
  role: UserRole;
  manager_id?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LeaveType {
  id: string;
  company_id: string;
  name: string;
  color_code: string;
  default_quota: number;
  is_unlimited: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface LeaveBalance {
  id: string;
  user_id: string;
  leave_type_id: string;
  year: number;
  allocated: number;
  used: number;
  adjustment: number;
  adjustment_note?: string;
  created_at: string;
  updated_at: string;
  // Joined
  leave_type?: LeaveType;
}

export interface LeaveRequest {
  id: string;
  company_id: string;
  user_id: string;
  leave_type_id: string;
  start_date: string;
  end_date: string;
  half_day_start: boolean;
  half_day_end: boolean;
  total_days: number;
  reason?: string;
  status: RequestStatus;
  reviewed_by?: string;
  reviewed_at?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
  // Joined
  leave_type?: LeaveType;
  user?: Profile;
  reviewer?: Profile;
  attachments?: LeaveAttachment[];
}

export interface LeaveAttachment {
  id: string;
  request_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  created_at: string;
}

export interface Invitation {
  id: string;
  company_id: string;
  email: string;
  full_name: string;
  role: UserRole;
  manager_id?: string;
  status: InviteStatus;
  invited_by: string;
  token_hash: string;
  expires_at: string;
  accepted_at?: string;
  created_at: string;
}

export interface BalanceAdjustment {
  id: string;
  balance_id: string;
  adjusted_by: string;
  previous_value: number;
  new_value: number;
  note: string;
  created_at: string;
}

// ─── UI State Types ─────────────────────────────────────

export interface AuthUser {
  id: string;
  profile: Profile;
  company: Company;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: UserRole[];
}

export interface DashboardStats {
  totalHeadcount: number;
  onLeaveToday: number;
  pendingApprovals: number;
}

export interface ReportData {
  byEmployee: { name: string; days: number }[];
  byType: { type: string; days: number; color: string }[];
  byMonth: { month: string; days: number }[];
}
