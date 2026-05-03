'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { type LeaveType } from '@/lib/types';

const PRESET_COLORS = ['#6C63FF', '#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6', '#14B8A6'];

export default function LeaveTypesPage() {
  const { leaveTypes, setLeaveTypes } = useAuth();
  const [editing, setEditing] = useState<string | null>(null);

  const handleSave = (id: string, updates: Partial<LeaveType>) => {
    setLeaveTypes(prev => prev.map(lt => lt.id === id ? { ...lt, ...updates } : lt));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-lf-text">Leave Types 🏷️</h1>
          <p className="text-sm text-lf-muted mt-1">
            Configure up to 10 leave types for your company ({leaveTypes.length}/10)
          </p>
        </div>
        <button
          disabled={leaveTypes.length >= 10}
          onClick={() => {
            const newType: LeaveType = {
              id: `lt-${Date.now()}`,
              company_id: 'comp-001',
              name: 'New Leave Type',
              default_quota: 10,
              is_unlimited: false,
              color_code: PRESET_COLORS[leaveTypes.length % PRESET_COLORS.length],
              is_active: true,
              sort_order: leaveTypes.length,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            };
            setLeaveTypes([...leaveTypes, newType]);
          }}
          className="btn-primary"
        >
          + Add Type
        </button>
      </div>

      {/* Type Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {leaveTypes.map(lt => (
          <div
            key={lt.id}
            className="card hover:border-lf-accent/20 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                  style={{ backgroundColor: lt.color_code }}
                >
                  {lt.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-lf-text">{lt.name}</h3>
                  <p className="text-xs text-lf-dim mt-0.5">
                    {lt.is_unlimited ? 'Unlimited' : `${lt.default_quota} days/year`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setEditing(editing === lt.id ? null : lt.id)}
                  className="text-xs text-lf-accent hover:text-lf-accent-hover font-medium"
                >
                  Edit
                </button>
              </div>
            </div>

            {/* Edit Panel */}
            {editing === lt.id && (
              <div className="pt-4 border-t border-lf-border space-y-4 slide-up">
                <div>
                  <label className="block text-xs font-medium text-lf-muted mb-1.5">Name</label>
                  <input
                    type="text"
                    defaultValue={lt.name}
                    onChange={(e) => handleSave(lt.id, { name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-lf-muted mb-1.5">Quota (days/year)</label>
                    <input
                      type="number"
                      defaultValue={lt.default_quota}
                      disabled={lt.is_unlimited}
                      onChange={(e) => handleSave(lt.id, { default_quota: parseInt(e.target.value) })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 h-full pt-5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lt.is_unlimited}
                        onChange={(e) => handleSave(lt.id, { is_unlimited: e.target.checked })}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-xs text-lf-muted">Unlimited</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-lf-muted mb-1.5">Color</label>
                  <div className="flex items-center gap-2">
                    {PRESET_COLORS.map(color => (
                      <button
                        key={color}
                        onClick={() => handleSave(lt.id, { color_code: color })}
                        className={`w-7 h-7 rounded-lg transition-transform hover:scale-110 ${
                          lt.color_code === color ? 'ring-2 ring-white ring-offset-2 ring-offset-lf-surface' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <button onClick={() => setEditing(null)} className="btn-ghost text-xs">Close</button>
                </div>
              </div>
            )}

            {/* Status */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-lf-border">
              <span className={`text-xs font-medium ${lt.is_active ? 'text-lf-success' : 'text-lf-dim'}`}>
                {lt.is_active ? '● Active' : '○ Inactive'}
              </span>
              <span className="text-xs text-lf-dim">Sort: #{lt.sort_order + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
