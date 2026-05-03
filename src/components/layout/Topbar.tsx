'use client';

import { useAuth } from '@/lib/auth-context';
import { getInitials } from '@/lib/utils';
import { type UserRole } from '@/lib/types';

const roleBadge: Record<UserRole, { label: string; className: string }> = {
  hr_admin: { label: 'HR Admin', className: 'bg-lf-accent/20 text-lf-accent' },
  manager: { label: 'Manager', className: 'bg-lf-success/20 text-lf-success' },
  employee: { label: 'Employee', className: 'bg-lf-warning/20 text-lf-warning' },
};

export default function Topbar() {
  const { profile, company, role, switchRole } = useAuth();
  const badge = roleBadge[role];

  return (
    <header className="fixed top-0 left-sidebar right-0 h-topbar bg-lf-bg border-b border-lf-border flex items-center justify-between px-6 z-20">
      {/* Company Name */}
      <div className="flex items-center gap-3">
        <h2 className="text-sm font-semibold text-lf-text">{company.name}</h2>
        <span className="text-xs text-lf-dim hidden sm:inline">•</span>
        <span className="text-xs text-lf-dim hidden sm:inline">{company.timezone}</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Demo Role Switcher */}
        <div className="flex items-center gap-1 bg-lf-surface rounded-full p-0.5 border border-lf-border">
          {(['employee', 'manager', 'hr_admin'] as UserRole[]).map(r => (
            <button
              key={r}
              onClick={() => switchRole(r)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                role === r
                  ? 'bg-lf-accent text-white shadow-sm'
                  : 'text-lf-muted hover:text-lf-text'
              }`}
            >
              {r === 'hr_admin' ? 'HR Admin' : r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-lf-text leading-tight">{profile.full_name}</p>
            <span className={`inline-block mt-0.5 px-2 py-0.5 text-[10px] font-semibold rounded-full ${badge.className}`}>
              {badge.label}
            </span>
          </div>
          <div className="w-9 h-9 rounded-full bg-lf-accent flex items-center justify-center text-white text-sm font-semibold">
            {getInitials(profile.full_name)}
          </div>
        </div>
      </div>
    </header>
  );
}
