'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { type UserRole } from '@/lib/types';

interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊', roles: ['employee', 'manager', 'hr_admin'] },
  { label: 'Apply for Leave', href: '/leave/apply', icon: '✈️', roles: ['employee', 'manager'] },
  { label: 'My History', href: '/leave/history', icon: '📋', roles: ['employee', 'manager'] },
  { label: 'Approvals', href: '/manager/inbox', icon: '📥', roles: ['manager', 'hr_admin'] },
  { label: 'Admin Dashboard', href: '/admin', icon: '🏢', roles: ['hr_admin'] },
  { label: 'People', href: '/admin/people', icon: '👥', roles: ['hr_admin'] },
  { label: 'Leave Types', href: '/admin/leave-types', icon: '🏷️', roles: ['hr_admin'] },
  { label: 'Reports', href: '/admin/reports', icon: '📈', roles: ['hr_admin'] },
  { label: 'Settings', href: '/admin/settings', icon: '⚙️', roles: ['hr_admin'] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useAuth();

  const filtered = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-sidebar bg-lf-bg border-r border-lf-border flex flex-col z-30">
      {/* Logo */}
      <div className="h-topbar flex items-center px-5 border-b border-lf-border">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-lf-accent flex items-center justify-center text-white text-sm font-bold
            group-hover:scale-105 transition-transform">
            LF
          </div>
          <span className="text-lg font-bold text-lf-text tracking-tight">LeaveFlow</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filtered.map(item => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? 'sidebar-item-active' : 'sidebar-item'}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-lf-border">
        <div className="px-4 py-2 text-xs text-lf-dim">
          LeaveFlow v1.0
        </div>
      </div>
    </aside>
  );
}
