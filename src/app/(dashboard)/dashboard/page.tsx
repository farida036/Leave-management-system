'use client';

import { useAuth } from '@/lib/auth-context';
import { getBalancesForUser, getRequestsForUser } from '@/lib/mock-data';
import { formatDateRange, getStatusClass, timeAgo } from '@/lib/utils';
import Link from 'next/link';

export default function DashboardPage() {
  const { profile, role, requests, balances, cancelRequest, profiles } = useAuth();

  // Redirect-like behavior: show role-appropriate content
  if (role === 'hr_admin') {
    return <HRDashboard />;
  }

  const userBalances = balances.filter(b => b.user_id === profile.id);
  const userRequests = requests.filter(r => r.user_id === profile.id);
  
  const pendingRequests = userRequests.filter(r => r.status === 'pending');
  const upcomingApproved = userRequests.filter(
    r => r.status === 'approved' && new Date(r.start_date) >= new Date()
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-lf-text">
            Welcome back, {profile.full_name.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-lf-muted mt-1">
            Here&apos;s your leave overview for 2026
          </p>
        </div>
        <Link href="/leave/apply" className="btn-primary">
          ✈️ Apply for Leave
        </Link>
      </div>

      {/* Balance Cards */}
      <div>
        <h2 className="text-sm font-semibold text-lf-muted uppercase tracking-wider mb-4">Leave Balances</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {userBalances.map(bal => {
            const remaining = bal.allocated - bal.used + bal.adjustment;
            const percentage = bal.allocated > 0 ? (bal.used / bal.allocated) * 100 : 0;
            return (
              <div key={bal.id} className="card hover:border-lf-accent/20 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div
                      className="w-3 h-3 rounded-full mb-2"
                      style={{ backgroundColor: bal.leave_type?.color_code }}
                    />
                    <h3 className="text-sm font-semibold text-lf-text">{bal.leave_type?.name}</h3>
                  </div>
                  <span className="text-2xl font-bold text-lf-text">{remaining}</span>
                </div>
                <div className="w-full h-1.5 bg-lf-raised rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                      backgroundColor: percentage > 80 ? '#EF4444' : bal.leave_type?.color_code,
                    }}
                  />
                </div>
                <p className="text-xs text-lf-dim">
                  {bal.used} used of {bal.allocated} days
                </p>
              </div>
            );
          })}
          {/* Unpaid Leave Card */}
          <div className="card hover:border-lf-accent/20 transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="w-3 h-3 rounded-full mb-2 bg-lf-muted" />
                <h3 className="text-sm font-semibold text-lf-text">Unpaid Leave</h3>
              </div>
              <span className="text-2xl font-bold text-lf-text">∞</span>
            </div>
            <div className="w-full h-1.5 bg-lf-raised rounded-full mb-2" />
            <p className="text-xs text-lf-dim">Unlimited — no quota</p>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Requests */}
        <div>
          <h2 className="text-sm font-semibold text-lf-muted uppercase tracking-wider mb-4">
            Pending Requests ({pendingRequests.length})
          </h2>
          {pendingRequests.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-3xl mb-3">🎉</p>
              <p className="text-sm text-lf-muted">No pending requests</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingRequests.map(req => (
                <div key={req.id} className="card slide-up flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: req.leave_type?.color_code }}
                      />
                      <span className="text-sm font-medium text-lf-text">
                        {req.leave_type?.name}
                      </span>
                      <span className={getStatusClass(req.status)}>{req.status}</span>
                    </div>
                    <p className="text-xs text-lf-muted">
                      {formatDateRange(req.start_date, req.end_date)} · {req.total_days} day(s)
                    </p>
                    <p className="text-xs text-lf-dim mt-1">{timeAgo(req.created_at)}</p>
                  </div>
                  <button 
                    onClick={() => cancelRequest(req.id)}
                    className="btn-ghost text-xs text-lf-danger hover:text-red-400"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Approved */}
        <div>
          <h2 className="text-sm font-semibold text-lf-muted uppercase tracking-wider mb-4">
            Upcoming Leaves ({upcomingApproved.length})
          </h2>
          {upcomingApproved.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-3xl mb-3">📅</p>
              <p className="text-sm text-lf-muted">No upcoming approved leaves</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingApproved.map(req => (
                <div key={req.id} className="card slide-up">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: req.leave_type?.color_code }}
                    />
                    <span className="text-sm font-medium text-lf-text">
                      {req.leave_type?.name}
                    </span>
                    <span className={getStatusClass(req.status)}>{req.status}</span>
                  </div>
                  <p className="text-xs text-lf-muted">
                    {formatDateRange(req.start_date, req.end_date)} · {req.total_days} day(s)
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── HR Admin Dashboard (inline) ────────────────────────
function HRDashboard() {
  const { profiles, requests } = useAuth();
  
  const totalHeadcount = profiles.filter(p => p.is_active).length;
  
  const today = new Date().toISOString().split('T')[0];
  const onLeaveToday = requests.filter(r => 
    r.status === 'approved' && 
    today >= r.start_date && 
    today <= r.end_date
  ).length;

  const pendingApprovals = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-lf-text">HR Dashboard 🏢</h1>
        <p className="text-sm text-lf-muted mt-1">Company-wide overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Headcount', value: totalHeadcount.toString(), icon: '👥', color: 'text-lf-accent' },
          { label: 'On Leave Today', value: onLeaveToday.toString(), icon: '🏖️', color: 'text-lf-success' },
          { label: 'Pending Approvals', value: pendingApprovals.toString(), icon: '⏳', color: 'text-lf-warning' },
        ].map((stat, i) => (
          <div key={i} className="card hover:border-lf-accent/20 transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{stat.icon}</span>
              <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
            <p className="text-sm text-lf-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Manage People', href: '/admin/people', icon: '👥' },
          { label: 'Leave Types', href: '/admin/leave-types', icon: '🏷️' },
          { label: 'View Reports', href: '/admin/reports', icon: '📈' },
          { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
        ].map((link, i) => (
          <Link
            key={i}
            href={link.href}
            className="card hover:border-lf-accent/30 hover:bg-lf-raised/30 transition-all duration-300 flex items-center gap-3 group"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">{link.icon}</span>
            <span className="text-sm font-medium text-lf-text">{link.label}</span>
            <span className="ml-auto text-lf-dim group-hover:text-lf-accent transition-colors">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
