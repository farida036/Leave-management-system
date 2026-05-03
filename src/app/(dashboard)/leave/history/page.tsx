'use client';

import { useAuth } from '@/lib/auth-context';
import { getRequestsForUser } from '@/lib/mock-data';
import { formatDateRange, getStatusClass, timeAgo } from '@/lib/utils';

export default function LeaveHistoryPage() {
  const { profile, requests, cancelRequest } = useAuth();
  const userRequests = requests
    .filter(r => r.user_id === profile.id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-lf-text">Leave History 📋</h1>
        <p className="text-sm text-lf-muted mt-1">All your leave requests</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <select className="select-field w-auto min-w-[160px]">
          <option>All Types</option>
          <option>Annual Leave</option>
          <option>Sick Leave</option>
          <option>Casual Leave</option>
          <option>Unpaid Leave</option>
        </select>
        <select className="select-field w-auto min-w-[140px]">
          <option>All Status</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
          <option>Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-lf-border">
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Type</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Dates</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Days</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Submitted</th>
              <th className="text-right text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-lf-border">
            {userRequests.map(req => (
              <tr key={req.id} className="hover:bg-lf-raised/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: req.leave_type?.color_code }}
                    />
                    <span className="text-sm text-lf-text">{req.leave_type?.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-lf-text">{formatDateRange(req.start_date, req.end_date)}</span>
                  {(req.half_day_start || req.half_day_end) && (
                    <span className="text-xs text-lf-dim ml-1">(half day)</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-lf-text">{req.total_days}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={getStatusClass(req.status)}>
                    {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-lf-muted">{timeAgo(req.created_at)}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  {req.status === 'pending' && (
                    <button 
                      onClick={() => cancelRequest(req.id)}
                      className="text-xs text-lf-danger hover:text-red-400 font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                  {req.status === 'rejected' && req.rejection_reason && (
                    <span className="text-xs text-lf-dim" title={req.rejection_reason}>
                      View reason
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {userRequests.length === 0 && (
          <div className="text-center py-16">
            <p className="text-3xl mb-3">📭</p>
            <p className="text-sm text-lf-muted">No leave requests yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
