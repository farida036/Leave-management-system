'use client';

import { useState } from 'react';
import { mockCompany } from '@/lib/mock-data';

const TIMEZONES = [
  'UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
  'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Asia/Kolkata', 'Asia/Tokyo',
  'Asia/Shanghai', 'Australia/Sydney', 'Pacific/Auckland',
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState(mockCompany.name);
  const [timezone, setTimezone] = useState(mockCompany.timezone);
  const [workWeek, setWorkWeek] = useState(mockCompany.work_week_mask);
  const [fiscalMonth, setFiscalMonth] = useState(mockCompany.fiscal_year_start_month);
  const [saved, setSaved] = useState(false);

  const toggleDay = (index: number) => {
    const arr = workWeek.split('');
    arr[index] = arr[index] === '1' ? '0' : '1';
    setWorkWeek(arr.join(''));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-lf-text">Settings ⚙️</h1>
        <p className="text-sm text-lf-muted mt-1">Configure your company workspace</p>
      </div>

      {saved && (
        <div className="slide-up bg-lf-success/10 border border-lf-success/30 rounded-card p-4 flex items-center gap-3">
          <span className="text-xl">✅</span>
          <p className="text-sm font-medium text-lf-success">Settings saved successfully!</p>
        </div>
      )}

      <div className="card space-y-6">
        {/* Company Name */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Company Name</label>
          <input
            type="text"
            value={companyName}
            onChange={e => setCompanyName(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Timezone</label>
          <select
            value={timezone}
            onChange={e => setTimezone(e.target.value)}
            className="select-field"
          >
            {TIMEZONES.map(tz => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>

        {/* Work Week */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Work Week</label>
          <p className="text-xs text-lf-dim mb-3">Select the working days for your company</p>
          <div className="flex gap-2">
            {DAYS.map((day, i) => (
              <button
                key={day}
                onClick={() => toggleDay(i)}
                className={`w-12 h-12 rounded-btn text-sm font-medium transition-all duration-200 ${
                  workWeek[i] === '1'
                    ? 'bg-lf-accent text-white shadow-sm'
                    : 'bg-lf-raised text-lf-dim hover:text-lf-muted'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Fiscal Year */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Fiscal Year Start Month</label>
          <select
            value={fiscalMonth}
            onChange={e => setFiscalMonth(Number(e.target.value))}
            className="select-field"
          >
            {[
              'January', 'February', 'March', 'April', 'May', 'June',
              'July', 'August', 'September', 'October', 'November', 'December',
            ].map((month, i) => (
              <option key={i} value={i + 1}>{month}</option>
            ))}
          </select>
          <p className="text-xs text-lf-dim mt-1">Leave balances auto-allocate at the start of this month</p>
        </div>

        {/* Logo */}
        <div>
          <label className="block text-sm font-medium text-lf-text mb-2">Company Logo</label>
          <div className="border-2 border-dashed border-lf-border rounded-btn p-8 text-center hover:border-lf-accent/30 transition-colors cursor-pointer">
            <p className="text-2xl mb-2">🏢</p>
            <p className="text-sm text-lf-muted">Upload your company logo</p>
            <p className="text-xs text-lf-dim mt-1">Used in PDF reports and email templates</p>
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end pt-2">
          <button onClick={handleSave} className="btn-primary">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
