'use client';

import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-lf-bg">
      <Sidebar />
      <Topbar />
      <main className="ml-sidebar pt-topbar">
        <div className="p-6 fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
