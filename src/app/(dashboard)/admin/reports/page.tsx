'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/lib/auth-context';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

export default function ReportsPage() {
  const { requests, profiles } = useAuth();
  const [dateRange, setDateRange] = useState({ start: '2026-01-01', end: '2026-12-31' });

  // Data by employee
  const byEmployee = useMemo(() => {
    const map = new Map<string, number>();
    requests
      .filter(r => r.status === 'approved')
      .forEach(r => {
        const user = profiles.find(p => p.id === r.user_id);
        const name = user?.full_name || 'Unknown';
        map.set(name, (map.get(name) || 0) + r.total_days);
      });
    return Array.from(map, ([name, days]) => ({ name, days }))
      .sort((a, b) => b.days - a.days);
  }, [requests, profiles]);

  // Data by type
  const byType = useMemo(() => {
    const map = new Map<string, { days: number; color: string }>();
    requests
      .filter(r => r.status === 'approved')
      .forEach(r => {
        const name = r.leave_type?.name || 'Unknown';
        const color = r.leave_type?.color_code || '#6C63FF';
        const existing = map.get(name) || { days: 0, color };
        map.set(name, { days: existing.days + r.total_days, color });
      });
    return Array.from(map, ([type, { days, color }]) => ({ type, days, color }));
  }, [requests]);

  // Data by month
  const byMonth = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data = months.map(m => ({ month: m, days: 0 }));
    requests
      .filter(r => r.status === 'approved')
      .forEach(r => {
        const monthIdx = new Date(r.start_date).getMonth();
        data[monthIdx].days += r.total_days;
      });
    return data;
  }, [requests]);

  const handleExportCSV = () => {
    const headers = 'Employee,Type,Start Date,End Date,Days,Status\n';
    const rows = requests
      .map(r => {
        const user = profiles.find(p => p.id === r.user_id);
        return `${user?.full_name},${r.leave_type?.name},${r.start_date},${r.end_date},${r.total_days},${r.status}`;
      })
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leave_report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-lf-text">Reports 📈</h1>
          <p className="text-sm text-lf-muted mt-1">Leave usage analytics and exports</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={dateRange.start}
            onChange={e => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            className="input-field w-auto"
          />
          <span className="text-lf-dim">to</span>
          <input
            type="date"
            value={dateRange.end}
            onChange={e => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            className="input-field w-auto"
          />
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-3">
        <button onClick={handleExportCSV} className="btn-secondary text-xs">
          📄 Export CSV
        </button>
        <button className="btn-secondary text-xs">
          📑 Export PDF
        </button>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By Employee */}
        <div className="card">
          <h2 className="text-sm font-semibold text-lf-text mb-4">Leave Usage by Employee</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byEmployee} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, color: '#F1F5F9' }}
                />
                <Bar dataKey="days" radius={[0, 4, 4, 0]}>
                  {byEmployee.map((_, i) => (
                    <Cell key={i} fill={['#6C63FF', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'][i % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* By Type */}
        <div className="card">
          <h2 className="text-sm font-semibold text-lf-text mb-4">Leave Usage by Type</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="type" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, color: '#F1F5F9' }}
                />
                <Bar dataKey="days" radius={[4, 4, 0, 0]}>
                  {byType.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* By Month */}
        <div className="card lg:col-span-2">
          <h2 className="text-sm font-semibold text-lf-text mb-4">Leave Usage by Month (2026)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, color: '#F1F5F9' }}
                />
                <Bar dataKey="days" fill="#6C63FF" radius={[4, 4, 0, 0]}>
                  {byMonth.map((entry, i) => (
                    <Cell key={i} fill={entry.days > 0 ? '#6C63FF' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
