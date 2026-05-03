'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { mockLeaveTypes } from '@/lib/mock-data';
import { calculateWorkingDays } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function ApplyLeavePage() {
  const { profile, company, balances, addRequest, leaveTypes } = useAuth();
  const router = useRouter();
  const userBalances = balances.filter(b => b.user_id === profile.id);

  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [halfDayStart, setHalfDayStart] = useState(false);
  const [halfDayEnd, setHalfDayEnd] = useState(false);
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedType = leaveTypes.find(lt => lt.id === leaveType);
  const selectedBalance = userBalances.find(b => b.leave_type_id === leaveType);
  
  const remaining = selectedBalance
    ? selectedBalance.allocated - selectedBalance.used + selectedBalance.adjustment
    : null;

  const workingDays = startDate && endDate
    ? calculateWorkingDays(startDate, endDate, company.work_week_mask, halfDayStart, halfDayEnd)
    : 0;

  const isFormValid = leaveType && startDate && endDate && workingDays > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    
    addRequest({
      company_id: company.id,
      user_id: profile.id,
      leave_type_id: leaveType,
      start_date: startDate,
      end_date: endDate,
      half_day_start: halfDayStart,
      half_day_end: halfDayEnd,
      total_days: workingDays,
      reason: reason,
      leave_type: selectedType,
      user: profile,
    });

    await new Promise(resolve => setTimeout(resolve, 800));
    router.push('/leave/history');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-lf-text">Apply for Leave ✈️</h1>
        <p className="text-sm text-lf-muted mt-1">Fill in the details below to submit your leave request</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        {/* Leave Type */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Leave Type</label>
          <select
            value={leaveType}
            onChange={e => setLeaveType(e.target.value)}
            className="select-field"
            required
          >
            <option value="">Select leave type...</option>
            {leaveTypes.filter(lt => lt.is_active).map(lt => (
              <option key={lt.id} value={lt.id}>{lt.name}</option>
            ))}
          </select>
          {selectedType && (
            <div className="mt-2 flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: selectedType.color_code }}
              />
              <span className="text-xs text-lf-muted">
                {selectedType.is_unlimited
                  ? 'Unlimited — no quota'
                  : `${remaining} days remaining of ${selectedBalance?.allocated}`}
              </span>
            </div>
          )}
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-lf-text mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="input-field"
              required
            />
            <label className="flex items-center gap-2 mt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={halfDayStart}
                onChange={e => setHalfDayStart(e.target.checked)}
                className="w-4 h-4 rounded border-lf-border bg-lf-surface text-lf-accent focus:ring-lf-accent"
              />
              <span className="text-xs text-lf-muted">Half day</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-lf-text mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              min={startDate}
              className="input-field"
              required
            />
            <label className="flex items-center gap-2 mt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={halfDayEnd}
                onChange={e => setHalfDayEnd(e.target.checked)}
                className="w-4 h-4 rounded border-lf-border bg-lf-surface text-lf-accent focus:ring-lf-accent"
              />
              <span className="text-xs text-lf-muted">Half day</span>
            </label>
          </div>
        </div>

        {/* Working Days Preview */}
        {startDate && endDate && (
          <div className={`p-4 rounded-btn border flex items-center gap-3 slide-up ${workingDays > 0 ? 'bg-lf-accent/10 border-lf-accent/20' : 'bg-lf-danger/10 border-lf-danger/20'}`}>
            <span className="text-2xl">{workingDays > 0 ? '📅' : '⚠️'}</span>
            <div>
              <p className={`text-sm font-medium ${workingDays > 0 ? 'text-lf-accent' : 'text-lf-danger'}`}>
                {workingDays > 0 
                  ? `You are applying for ${workingDays} working day(s)` 
                  : 'Invalid date range or no working days selected'}
              </p>
              <p className="text-xs text-lf-muted mt-0.5">
                {workingDays > 0 ? 'Weekends are automatically excluded' : 'Please ensure the selected range includes working days.'}
              </p>
            </div>
          </div>
        )}

        {/* Reason */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">
            Reason <span className="text-lf-dim font-normal">(optional)</span>
          </label>
          <textarea
            value={reason}
            onChange={e => setReason(e.target.value.slice(0, 500))}
            placeholder="Brief reason for your leave..."
            rows={3}
            className="textarea-field"
          />
          <p className="text-xs text-lf-dim mt-1 text-right">{reason.length}/500</p>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">
            Attachment <span className="text-lf-dim font-normal">(optional)</span>
          </label>
          <div className="border-2 border-dashed border-lf-border rounded-btn p-6 text-center hover:border-lf-accent/30 transition-colors cursor-pointer">
            <p className="text-2xl mb-2">📎</p>
            <p className="text-sm text-lf-muted">Drag & drop or click to upload</p>
            <p className="text-xs text-lf-dim mt-1">PDF, JPG, PNG — Max 5 MB</p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col items-end gap-3 pt-2">
          {!isFormValid && startDate && endDate && (
            <p className="text-xs text-lf-danger">Please fill all fields and ensure working days {'>'} 0</p>
          )}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => router.back()} className="btn-ghost">Cancel</button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!isFormValid || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

