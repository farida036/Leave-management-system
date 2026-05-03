import { Company, Profile, LeaveType, LeaveBalance, LeaveRequest, Invitation, type UserRole } from './types';

// ─── Company ────────────────────────────────────────────
export const mockCompany: Company = {
  id: 'comp-001',
  name: 'Acme Corp',
  slug: 'acme-corp',
  timezone: 'Asia/Kolkata',
  work_week_mask: '1111100',
  fiscal_year_start_month: 1,
  logo_url: undefined,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
};

// ─── Profiles ───────────────────────────────────────────
export const mockProfiles: Profile[] = [
  {
    id: 'user-001',
    company_id: 'comp-001',
    email: 'sarah@acme.com',
    full_name: 'Sarah Johnson',
    role: 'hr_admin',
    is_active: true,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'user-002',
    company_id: 'comp-001',
    email: 'mike@acme.com',
    full_name: 'Mike Chen',
    role: 'manager',
    is_active: true,
    created_at: '2026-01-15T00:00:00Z',
    updated_at: '2026-01-15T00:00:00Z',
  },
  {
    id: 'user-003',
    company_id: 'comp-001',
    email: 'john@acme.com',
    full_name: 'John Doe',
    role: 'employee',
    manager_id: 'user-002',
    is_active: true,
    created_at: '2026-02-01T00:00:00Z',
    updated_at: '2026-02-01T00:00:00Z',
  },
  {
    id: 'user-004',
    company_id: 'comp-001',
    email: 'jane@acme.com',
    full_name: 'Jane Smith',
    role: 'employee',
    manager_id: 'user-002',
    is_active: true,
    created_at: '2026-02-01T00:00:00Z',
    updated_at: '2026-02-01T00:00:00Z',
  },
  {
    id: 'user-005',
    company_id: 'comp-001',
    email: 'alex@acme.com',
    full_name: 'Alex Rivera',
    role: 'employee',
    manager_id: 'user-002',
    is_active: true,
    created_at: '2026-02-15T00:00:00Z',
    updated_at: '2026-02-15T00:00:00Z',
  },
  {
    id: 'user-006',
    company_id: 'comp-001',
    email: 'priya@acme.com',
    full_name: 'Priya Patel',
    role: 'manager',
    is_active: true,
    created_at: '2026-01-20T00:00:00Z',
    updated_at: '2026-01-20T00:00:00Z',
  },
  {
    id: 'user-007',
    company_id: 'comp-001',
    email: 'tom@acme.com',
    full_name: 'Tom Wilson',
    role: 'employee',
    manager_id: 'user-006',
    is_active: true,
    created_at: '2026-03-01T00:00:00Z',
    updated_at: '2026-03-01T00:00:00Z',
  },
  {
    id: 'user-008',
    company_id: 'comp-001',
    email: 'emma@acme.com',
    full_name: 'Emma Davis',
    role: 'employee',
    manager_id: 'user-006',
    is_active: true,
    created_at: '2026-03-01T00:00:00Z',
    updated_at: '2026-03-01T00:00:00Z',
  },
];

// ─── Leave Types ────────────────────────────────────────
export const mockLeaveTypes: LeaveType[] = [
  {
    id: 'lt-001',
    company_id: 'comp-001',
    name: 'Annual Leave',
    color_code: '#6C63FF',
    default_quota: 15,
    is_unlimited: false,
    is_active: true,
    sort_order: 0,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'lt-002',
    company_id: 'comp-001',
    name: 'Sick Leave',
    color_code: '#EF4444',
    default_quota: 10,
    is_unlimited: false,
    is_active: true,
    sort_order: 1,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'lt-003',
    company_id: 'comp-001',
    name: 'Casual Leave',
    color_code: '#F59E0B',
    default_quota: 5,
    is_unlimited: false,
    is_active: true,
    sort_order: 2,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'lt-004',
    company_id: 'comp-001',
    name: 'Unpaid Leave',
    color_code: '#94A3B8',
    default_quota: 0,
    is_unlimited: true,
    is_active: true,
    sort_order: 3,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  },
];

// ─── Leave Balances ─────────────────────────────────────
const generateBalances = (userId: string): LeaveBalance[] =>
  mockLeaveTypes.filter(lt => !lt.is_unlimited).map((lt, i) => ({
    id: `bal-${userId}-${i}`,
    user_id: userId,
    leave_type_id: lt.id,
    year: 2026,
    allocated: lt.default_quota,
    used: Math.floor(Math.random() * (lt.default_quota * 0.4)),
    adjustment: 0,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    leave_type: lt,
  }));

export const mockBalances: LeaveBalance[] = mockProfiles
  .filter(p => p.role !== 'hr_admin')
  .flatMap(p => generateBalances(p.id));

// ─── Leave Requests ─────────────────────────────────────
export const mockRequests: LeaveRequest[] = [
  {
    id: 'req-001',
    company_id: 'comp-001',
    user_id: 'user-003',
    leave_type_id: 'lt-001',
    start_date: '2026-05-12',
    end_date: '2026-05-14',
    half_day_start: false,
    half_day_end: false,
    total_days: 3,
    reason: 'Family vacation to Goa — flights already booked.',
    status: 'pending',
    created_at: '2026-05-01T10:30:00Z',
    updated_at: '2026-05-01T10:30:00Z',
    leave_type: mockLeaveTypes[0],
    user: mockProfiles[2],
  },
  {
    id: 'req-002',
    company_id: 'comp-001',
    user_id: 'user-004',
    leave_type_id: 'lt-002',
    start_date: '2026-05-06',
    end_date: '2026-05-06',
    half_day_start: false,
    half_day_end: false,
    total_days: 1,
    reason: 'Not feeling well, need to visit the doctor.',
    status: 'pending',
    created_at: '2026-05-02T08:15:00Z',
    updated_at: '2026-05-02T08:15:00Z',
    leave_type: mockLeaveTypes[1],
    user: mockProfiles[3],
  },
  {
    id: 'req-003',
    company_id: 'comp-001',
    user_id: 'user-005',
    leave_type_id: 'lt-001',
    start_date: '2026-05-20',
    end_date: '2026-05-23',
    half_day_start: false,
    half_day_end: true,
    total_days: 3.5,
    reason: 'Attending a friend\'s wedding out of town.',
    status: 'pending',
    created_at: '2026-04-28T14:00:00Z',
    updated_at: '2026-04-28T14:00:00Z',
    leave_type: mockLeaveTypes[0],
    user: mockProfiles[4],
  },
  {
    id: 'req-004',
    company_id: 'comp-001',
    user_id: 'user-003',
    leave_type_id: 'lt-003',
    start_date: '2026-04-15',
    end_date: '2026-04-15',
    half_day_start: true,
    half_day_end: true,
    total_days: 0.5,
    reason: 'Personal errand in the morning.',
    status: 'approved',
    reviewed_by: 'user-002',
    reviewed_at: '2026-04-14T16:00:00Z',
    created_at: '2026-04-14T09:00:00Z',
    updated_at: '2026-04-14T16:00:00Z',
    leave_type: mockLeaveTypes[2],
    user: mockProfiles[2],
    reviewer: mockProfiles[1],
  },
  {
    id: 'req-005',
    company_id: 'comp-001',
    user_id: 'user-007',
    leave_type_id: 'lt-001',
    start_date: '2026-05-08',
    end_date: '2026-05-09',
    half_day_start: false,
    half_day_end: false,
    total_days: 2,
    reason: 'Short trip with family.',
    status: 'pending',
    created_at: '2026-05-01T11:00:00Z',
    updated_at: '2026-05-01T11:00:00Z',
    leave_type: mockLeaveTypes[0],
    user: mockProfiles[6],
  },
  {
    id: 'req-006',
    company_id: 'comp-001',
    user_id: 'user-004',
    leave_type_id: 'lt-001',
    start_date: '2026-03-10',
    end_date: '2026-03-14',
    half_day_start: false,
    half_day_end: false,
    total_days: 5,
    reason: 'Annual holiday — visiting parents.',
    status: 'approved',
    reviewed_by: 'user-002',
    reviewed_at: '2026-03-05T10:00:00Z',
    created_at: '2026-03-03T09:00:00Z',
    updated_at: '2026-03-05T10:00:00Z',
    leave_type: mockLeaveTypes[0],
    user: mockProfiles[3],
    reviewer: mockProfiles[1],
  },
  {
    id: 'req-007',
    company_id: 'comp-001',
    user_id: 'user-008',
    leave_type_id: 'lt-002',
    start_date: '2026-04-22',
    end_date: '2026-04-22',
    half_day_start: false,
    half_day_end: false,
    total_days: 1,
    reason: 'Migraine — resting at home.',
    status: 'rejected',
    reviewed_by: 'user-006',
    reviewed_at: '2026-04-21T17:00:00Z',
    rejection_reason: 'Important client demo on this day, please reschedule.',
    created_at: '2026-04-21T08:00:00Z',
    updated_at: '2026-04-21T17:00:00Z',
    leave_type: mockLeaveTypes[1],
    user: mockProfiles[7],
    reviewer: mockProfiles[5],
  },
  {
    id: 'req-008',
    company_id: 'comp-001',
    user_id: 'user-005',
    leave_type_id: 'lt-003',
    start_date: '2026-04-01',
    end_date: '2026-04-02',
    half_day_start: false,
    half_day_end: false,
    total_days: 2,
    reason: 'Moving to a new apartment.',
    status: 'approved',
    reviewed_by: 'user-002',
    reviewed_at: '2026-03-28T12:00:00Z',
    created_at: '2026-03-27T10:00:00Z',
    updated_at: '2026-03-28T12:00:00Z',
    leave_type: mockLeaveTypes[2],
    user: mockProfiles[4],
    reviewer: mockProfiles[1],
  },
];

// ─── Invitations ────────────────────────────────────────
export const mockInvitations: Invitation[] = [
  {
    id: 'inv-001',
    company_id: 'comp-001',
    email: 'newbie@acme.com',
    full_name: 'New Employee',
    role: 'employee',
    manager_id: 'user-002',
    status: 'pending',
    invited_by: 'user-001',
    token_hash: 'abc123hash',
    expires_at: '2026-05-10T00:00:00Z',
    created_at: '2026-05-01T00:00:00Z',
  },
];

// ─── Demo Auth State ────────────────────────────────────
export type DemoRole = UserRole;

export function getDemoUser(role: DemoRole): { profile: Profile; company: Company } {
  const profileMap: Record<DemoRole, Profile> = {
    hr_admin: mockProfiles[0],
    manager: mockProfiles[1],
    employee: mockProfiles[2],
  };
  return { profile: profileMap[role], company: mockCompany };
}

export function getDirectReports(managerId: string): Profile[] {
  return mockProfiles.filter(p => p.manager_id === managerId);
}

export function getPendingRequestsForManager(managerId: string): LeaveRequest[] {
  const reportIds = getDirectReports(managerId).map(p => p.id);
  return mockRequests
    .filter(r => reportIds.includes(r.user_id) && r.status === 'pending')
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

export function getRequestsForUser(userId: string): LeaveRequest[] {
  return mockRequests
    .filter(r => r.user_id === userId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export function getBalancesForUser(userId: string): LeaveBalance[] {
  return mockBalances.filter(b => b.user_id === userId);
}
