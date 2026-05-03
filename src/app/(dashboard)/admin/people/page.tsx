'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { getInitials } from '@/lib/utils';
import { type UserRole, type Invitation } from '@/lib/types';

const roleBadgeStyle: Record<UserRole, string> = {
  hr_admin: 'bg-lf-accent/20 text-lf-accent',
  manager: 'bg-lf-success/20 text-lf-success',
  employee: 'bg-lf-warning/20 text-lf-warning',
};

export default function PeoplePage() {
  const { profiles, invitations, addInvitation, removeInvitation, acceptInvitation, removeProfile } = useAuth();
  const [showInvite, setShowInvite] = useState(false);
  const employees = profiles.filter(p => p.is_active);
  
  const [newInvite, setNewInvite] = useState({
    full_name: '',
    email: '',
    role: 'employee' as UserRole,
    manager_id: '',
  });

  const handleSendInvite = () => {
    if (!newInvite.full_name || !newInvite.email) {
      alert('Please fill in both name and email.');
      return;
    }

    const invitation: Invitation = {
      id: `inv-${Date.now()}`,
      company_id: 'comp-001',
      email: newInvite.email,
      full_name: newInvite.full_name,
      role: newInvite.role,
      manager_id: newInvite.manager_id || undefined,
      status: 'pending',
      invited_by: 'user-001',
      token_hash: Math.random().toString(36).substring(7),
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
    };

    addInvitation(invitation);
    setNewInvite({ full_name: '', email: '', role: 'employee', manager_id: '' });
    setShowInvite(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-lf-text">People 👥</h1>
          <p className="text-sm text-lf-muted mt-1">{employees.length} active employees</p>
        </div>
        <button onClick={() => setShowInvite(!showInvite)} className="btn-primary">
          + Invite Employee
        </button>
      </div>

      {/* Invite Form */}
      {showInvite && (
        <div className="card slide-up border-lf-accent/30">
          <h3 className="text-sm font-semibold text-lf-text mb-4">Invite New Employee</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="input-field"
              value={newInvite.full_name}
              onChange={(e) => setNewInvite({ ...newInvite, full_name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email Address"
              className="input-field"
              value={newInvite.email}
              onChange={(e) => setNewInvite({ ...newInvite, email: e.target.value })}
            />
            <select
              className="select-field"
              value={newInvite.role}
              onChange={(e) => setNewInvite({ ...newInvite, role: e.target.value as UserRole })}
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <select
              className="select-field"
              value={newInvite.manager_id}
              onChange={(e) => setNewInvite({ ...newInvite, manager_id: e.target.value })}
            >
              <option value="">Select Manager...</option>
              {employees.filter(p => p.role === 'manager').map(m => (
                <option key={m.id} value={m.id}>{m.full_name}</option>
              ))}
            </select>
            <div />
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowInvite(false)} className="btn-ghost">Cancel</button>
              <button onClick={handleSendInvite} className="btn-primary">Send Invite</button>
            </div>
          </div>
        </div>
      )}

      {/* Employee Table */}
      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-lf-border">
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Employee</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Email</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Role</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Manager</th>
              <th className="text-left text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-right text-xs font-semibold text-lf-muted uppercase tracking-wider px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-lf-border">
            {employees.map(emp => {
              const manager = employees.find(p => p.id === emp.manager_id);
              return (
                <tr key={emp.id} className="hover:bg-lf-raised/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-lf-accent flex items-center justify-center text-white text-xs font-semibold">
                        {getInitials(emp.full_name)}
                      </div>
                      <span className="text-sm font-medium text-lf-text">{emp.full_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-lf-muted">{emp.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${roleBadgeStyle[emp.role]}`}>
                      {emp.role === 'hr_admin' ? 'HR Admin' : emp.role.charAt(0).toUpperCase() + emp.role.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-lf-muted">
                    {manager ? manager.full_name : '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-lf-success">
                      <span className="w-1.5 h-1.5 rounded-full bg-lf-success" />
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => removeProfile(emp.id)}
                      className="text-lf-dim hover:text-lf-danger transition-colors p-2"
                      title="Remove Employee"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pending Invitations */}
      {invitations.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-lf-muted uppercase tracking-wider mb-4">Pending Invitations ({invitations.length})</h2>
          <div className="space-y-3">
            {invitations.map(inv => (
              <div key={inv.id} className="card flex items-center justify-between slide-up">
                <div>
                  <p className="text-sm font-medium text-lf-text">{inv.full_name}</p>
                  <p className="text-xs text-lf-muted">{inv.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="badge-pending">Pending</span>
                  <div className="flex items-center gap-2 border-l border-lf-border ml-2 pl-3">
                    <button 
                      onClick={() => acceptInvitation(inv.id)}
                      className="btn-primary h-8 px-3 text-xs"
                    >
                      Accept
                    </button>
                    <button 
                      onClick={() => removeInvitation(inv.id)}
                      className="text-xs text-lf-danger hover:text-red-400 font-medium px-2"
                    >
                      Revoke
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


