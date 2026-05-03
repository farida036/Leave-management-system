'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { formatDateRange, getInitials, timeAgo } from '@/lib/utils';

export default function ManagerInboxPage() {
  const { profile, role, requests, updateRequestStatus, profiles } = useAuth();
  
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Filtering logic:
  // 1. HR Admins see requests from Managers (and anyone without a manager)
  // 2. Managers see requests from their direct reports
  const pendingRequests = requests.filter(req => {
    if (req.status !== 'pending') return false;
    if (req.user_id === profile.id) return false; // Don't approve your own leave
    
    const requester = profiles.find(p => p.id === req.user_id);
    if (!requester) return false;

    if (role === 'hr_admin') {
      // HR sees requests from managers or those with no manager assigned
      return requester.role === 'manager' || !requester.manager_id;
    }
    
    if (role === 'manager') {
      // Managers see their direct reports
      return requester.manager_id === profile.id;
    }

    return false;
  });

  const handleApprove = (id: string) => {
    updateRequestStatus(id, 'approved');
  };

  const handleReject = (id: string) => {
    if (rejectingId === id) {
      if (!rejectReason.trim()) return;
      updateRequestStatus(id, 'rejected', rejectReason);
      setRejectingId(null);
      setRejectReason('');
    } else {
      setRejectingId(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-lf-text">
            {role === 'hr_admin' ? 'HR Approvals' : 'Approvals Inbox'} 📥
          </h1>
          <p className="text-sm text-lf-muted mt-1">
            {pendingRequests.length} pending request(s) for your review
          </p>
        </div>
      </div>

      {/* Request Cards */}
      {pendingRequests.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-4xl mb-4">🎉</p>
          <p className="text-lg font-medium text-lf-text">All caught up!</p>
          <p className="text-sm text-lf-muted mt-1">No pending requests to review</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingRequests.map((req, idx) => (
            <div
              key={req.id}
              className="card slide-up hover:border-lf-accent/20 transition-all duration-300"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-semibold"
                  style={{ backgroundColor: req.leave_type?.color_code || '#6C63FF' }}
                >
                  {getInitials(req.user?.full_name || '')}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-sm font-semibold text-lf-text">{req.user?.full_name}</span>
                    <span className="text-xs text-lf-dim">•</span>
                    <span
                      className="inline-flex items-center gap-1 text-xs font-medium"
                      style={{ color: req.leave_type?.color_code }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: req.leave_type?.color_code }}
                      />
                      {req.leave_type?.name}
                    </span>
                  </div>
                  <p className="text-sm text-lf-text">
                    {formatDateRange(req.start_date, req.end_date)}
                    <span className="text-lf-muted"> · {req.total_days} day(s)</span>
                    {(req.half_day_start || req.half_day_end) && (
                      <span className="text-lf-dim"> (includes half day)</span>
                    )}
                  </p>
                  {req.reason && (
                    <p className="text-sm text-lf-muted mt-2 leading-relaxed">
                      &ldquo;{req.reason}&rdquo;
                    </p>
                  )}
                  <p className="text-xs text-lf-dim mt-2">Submitted {timeAgo(req.created_at)}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleApprove(req.id)}
                    className="btn-primary text-xs px-4 h-9"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => handleReject(req.id)}
                    className="btn-danger text-xs px-4 h-9"
                  >
                    ✕ Reject
                  </button>
                </div>
              </div>

              {/* Reject Reason Input */}
              {rejectingId === req.id && (
                <div className="mt-4 pt-4 border-t border-lf-border slide-up">
                  <label className="block text-sm font-medium text-lf-text mb-2">
                    Rejection Reason <span className="text-lf-dim">(required)</span>
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={rejectReason}
                      onChange={e => setRejectReason(e.target.value.slice(0, 200))}
                      placeholder="Brief reason for rejection..."
                      className="input-field flex-1"
                      autoFocus
                    />
                    <button
                      onClick={() => handleReject(req.id)}
                      disabled={!rejectReason.trim()}
                      className="btn-danger text-xs px-4 h-10"
                    >
                      Confirm Reject
                    </button>
                    <button
                      onClick={() => { setRejectingId(null); setRejectReason(''); }}
                      className="btn-ghost text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                  <p className="text-xs text-lf-dim mt-1 text-right">{rejectReason.length}/200</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

