'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { getStatusClass } from '@/lib/utils';

export default function AdminDashboardPage() {
  const { profiles, requests } = useAuth();
  const employees = profiles.filter(p => p.role !== 'hr_admin' && p.is_active);
  const pendingCount = requests.filter(r => r.status === 'pending').length;
  
  const today = new Date().toISOString().split('T')[0];
  const onLeaveToday = requests.filter(r => 
    r.status === 'approved' && 
    today >= r.start_date && 
    today <= r.end_date
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-lf-text">Admin Dashboard 🏢</h1>
        <p className="text-sm text-lf-muted mt-1">Company-wide overview and quick actions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Headcount', value: employees.length, icon: '👥', color: 'text-lf-accent', bg: 'bg-lf-accent/10' },
          { label: 'On Leave Today', value: onLeaveToday, icon: '🏖️', color: 'text-lf-success', bg: 'bg-lf-success/10' },
          { label: 'Pending Approvals', value: pendingCount, icon: '⏳', color: 'text-lf-warning', bg: 'bg-lf-warning/10', href: '/manager/inbox' },
        ].map((stat, i) => {
          const Content = (
            <div className="flex items-center justify-between h-full">
              <div>
                <p className="text-sm text-lf-muted mb-1">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          );

          return stat.href ? (
            <Link key={i} href={stat.href} className="card hover:border-lf-accent/20 transition-all duration-300">
              {Content}
            </Link>
          ) : (
            <div key={i} className="card" tabIndex={0}>
              {Content}
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Review Requests', href: '/manager/inbox', icon: '📥', desc: 'Approve leave' },
          { label: 'Manage People', href: '/admin/people', icon: '👥', desc: 'Invite, manage roles' },
          { label: 'Leave Types', href: '/admin/leave-types', icon: '🏷️', desc: 'Configure types' },
          { label: 'View Reports', href: '/admin/reports', icon: '📈', desc: 'Usage analytics' },
          { label: 'Settings', href: '/admin/settings', icon: '⚙️', desc: 'Company config' },
        ].map((link, i) => (
          <Link
            key={i}
            href={link.href}
            className="card hover:border-lf-accent/30 hover:bg-lf-raised/20 transition-all duration-300 group"
          >
            <span className="text-2xl mb-3 block group-hover:scale-110 transition-transform">{link.icon}</span>
            <p className="text-sm font-semibold text-lf-text">{link.label}</p>
            <p className="text-xs text-lf-dim mt-0.5">{link.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-sm font-semibold text-lf-muted uppercase tracking-wider mb-4">Recent Leave Activity</h2>
        <div className="card p-0 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-lf-border">
                <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Employee</th>
                <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Type</th>
                <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Days</th>
                <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-lf-border">
              {requests.slice(0, 10).map(req => {
                const user = profiles.find(p => p.id === req.user_id);
                return (
                  <tr key={req.id} className="hover:bg-lf-raised/30 transition-colors">
                    <td className="px-6 py-3 text-sm text-lf-text">{user?.full_name || 'Unknown'}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: req.leave_type?.color_code }} />
                        <span className="text-sm text-lf-text">{req.leave_type?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-lf-text">{req.total_days}</td>
                    <td className="px-6 py-3">
                      <span className={getStatusClass(req.status)}>
                        {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-sm text-lf-dim">No recent activity</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
