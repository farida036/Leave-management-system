'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { type UserRole } from '@/lib/types';

export default function LandingPage() {
  const { profiles, loginAs } = useAuth();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleSelectProfile = (profileId: string) => {
    loginAs(profileId);
    router.push('/dashboard');
  };

  const filteredProfiles = selectedRole 
    ? profiles.filter(p => p.role === selectedRole && p.is_active)
    : [];

  const roles = [
    {
      id: 'employee' as UserRole,
      title: 'Employee',
      icon: '👤',
      desc: 'Submit leave requests and view your balance.',
      color: 'from-lf-warning/20 to-lf-warning/5',
      borderColor: 'group-hover:border-lf-warning/50',
      iconBg: 'bg-lf-warning/10 text-lf-warning',
    },
    {
      id: 'manager' as UserRole,
      title: 'Manager',
      icon: '💼',
      desc: 'Approve team requests and manage schedules.',
      color: 'from-lf-success/20 to-lf-success/5',
      borderColor: 'group-hover:border-lf-success/50',
      iconBg: 'bg-lf-success/10 text-lf-success',
    },
    {
      id: 'hr_admin' as UserRole,
      title: 'HR Admin',
      icon: '🏢',
      desc: 'Full access to company-wide reports and settings.',
      color: 'from-lf-accent/20 to-lf-accent/5',
      borderColor: 'group-hover:border-lf-accent/50',
      iconBg: 'bg-lf-accent/10 text-lf-accent',
    },
  ];

  return (
    <div className="min-h-screen bg-lf-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-lf-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl w-full text-center slide-up">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-lf-accent flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-lf-accent/20">
            LF
          </div>
          <h1 className="text-3xl font-bold text-lf-text tracking-tight">LeaveFlow</h1>
        </div>

        {!selectedRole ? (
          <>
            <h2 className="text-2xl md:text-4xl font-bold text-lf-text mb-4">Choose your persona</h2>
            <p className="text-lf-muted text-lg mb-12 max-w-xl mx-auto">
              To get started with the demo, please select the role you would like to experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {roles.map((role, i) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`group relative flex flex-col items-center p-8 bg-gradient-to-b ${role.color} border border-lf-border rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40 ${role.borderColor}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className={`w-16 h-16 rounded-2xl ${role.iconBg} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                    {role.icon}
                  </div>
                  <h3 className="text-xl font-bold text-lf-text mb-3">{role.title}</h3>
                  <p className="text-sm text-lf-muted leading-relaxed">
                    {role.desc}
                  </p>
                  
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-lf-text opacity-0 group-hover:opacity-100 transition-opacity">
                    View Profiles <span>→</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="slide-up">
            <button 
              onClick={() => setSelectedRole(null)}
              className="text-sm text-lf-accent hover:text-lf-accent-hover mb-6 flex items-center gap-2 mx-auto"
            >
              ← Back to roles
            </button>
            <h2 className="text-2xl md:text-4xl font-bold text-lf-text mb-4">Select a {selectedRole.replace('_', ' ')}</h2>
            <p className="text-lf-muted text-lg mb-12">
              Choose one of the existing profiles to sign in as.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {filteredProfiles.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectProfile(p.id)}
                  className="card flex items-center gap-4 p-4 hover:border-lf-accent/50 hover:bg-lf-surface/50 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-lf-accent flex items-center justify-center text-white text-sm font-bold">
                    {p.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-lf-text">{p.full_name}</p>
                    <p className="text-xs text-lf-dim">{p.email}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="mt-16 text-xs text-lf-dim">
          LeaveFlow v1.0 &middot; Built for modern startups
        </p>
      </div>
    </div>
  );
}

