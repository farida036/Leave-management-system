'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { type UserRole, type Profile, type Company, type LeaveRequest, type LeaveBalance, type Invitation, type RequestStatus, type LeaveType } from '@/lib/types';
import { mockCompany, mockProfiles, mockRequests, mockBalances, mockInvitations, mockLeaveTypes } from '@/lib/mock-data';

interface AuthContextType {
  // Auth State
  profile: Profile;
  company: Company;
  role: UserRole;
  loginAs: (profileId: string) => void;
  isAuthenticated: boolean;

  // Data State
  profiles: Profile[];
  requests: LeaveRequest[];
  balances: LeaveBalance[];
  invitations: Invitation[];
  leaveTypes: LeaveType[];

  // Actions
  addRequest: (request: Omit<LeaveRequest, 'id' | 'created_at' | 'updated_at' | 'status'>) => void;
  updateRequestStatus: (requestId: string, status: RequestStatus, rejectionReason?: string) => void;
  addProfile: (profile: Profile) => void;
  removeProfile: (profileId: string) => void;
  addInvitation: (inv: Invitation) => void;
  removeInvitation: (invId: string) => void;
  acceptInvitation: (invId: string) => void;
  cancelRequest: (requestId: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'leaveflow_storage_v1';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Data States
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [balances, setBalances] = useState<LeaveBalance[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  
  // Current User State
  const [currentUserId, setCurrentUserId] = useState<string>('user-001');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setProfiles(data.profiles);
      setRequests(data.requests);
      setBalances(data.balances);
      setInvitations(data.invitations);
      setLeaveTypes(data.leaveTypes || mockLeaveTypes);
      setCurrentUserId(data.currentUserId || 'user-001');
    } else {
      setProfiles(mockProfiles);
      setRequests(mockRequests);
      setBalances(mockBalances);
      setInvitations(mockInvitations);
      setLeaveTypes(mockLeaveTypes);
    }
    setIsInitialized(true);
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (isInitialized) {
      const data = { profiles, requests, balances, invitations, leaveTypes, currentUserId };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [profiles, requests, balances, invitations, leaveTypes, currentUserId, isInitialized]);

  const profile = profiles.find(p => p.id === currentUserId) || mockProfiles[0];
  const role = profile.role;

  const loginAs = useCallback((profileId: string) => {
    setCurrentUserId(profileId);
  }, []);

  const switchRole = useCallback((roleOrId: string) => {
    // If it's a direct profile ID, use it
    if (profiles.some(p => p.id === roleOrId)) {
      setCurrentUserId(roleOrId);
      return;
    }

    // Otherwise, try to find a default profile for the role
    const profileForRole = profiles.find(p => p.role === roleOrId);
    if (profileForRole) {
      setCurrentUserId(profileForRole.id);
    }
  }, [profiles]);

  const addRequest = useCallback((req: Omit<LeaveRequest, 'id' | 'created_at' | 'updated_at' | 'status'>) => {
    const newRequest: LeaveRequest = {
      ...req,
      id: `req-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setRequests(prev => [newRequest, ...prev]);
  }, []);

  const updateRequestStatus = useCallback((requestId: string, status: RequestStatus, rejectionReason?: string) => {
    setRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          status,
          rejection_reason: rejectionReason,
          reviewed_by: currentUserId,
          reviewed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
      }
      return r;
    }));
  }, [currentUserId]);

  const addProfile = useCallback((p: Profile) => {
    setProfiles(prev => [...prev, p]);
  }, []);

  const removeProfile = useCallback((id: string) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
  }, []);

  const addInvitation = useCallback((inv: Invitation) => {
    setInvitations(prev => [inv, ...prev]);
  }, []);

  const removeInvitation = useCallback((id: string) => {
    setInvitations(prev => prev.filter(i => i.id !== id));
  }, []);

  const acceptInvitation = useCallback((invId: string) => {
    const inv = invitations.find(i => i.id === invId);
    if (!inv) return;

    const newProfile: Profile = {
      id: `user-${Date.now()}`,
      company_id: inv.company_id,
      email: inv.email,
      full_name: inv.full_name,
      role: inv.role,
      manager_id: inv.manager_id,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setProfiles(prev => [...prev, newProfile]);
    setInvitations(prev => prev.filter(i => i.id !== invId));
  }, [invitations]);

  const cancelRequest = useCallback((id: string) => {
    setRequests(prev => prev.map(r => {
      if (r.id === id) return { ...r, status: 'cancelled' as const, updated_at: new Date().toISOString() };
      return r;
    }));
  }, []);

  if (!isInitialized) return null;

  return (
    <AuthContext.Provider
      value={{
        profile,
        company: mockCompany,
        role,
        loginAs,
        isAuthenticated: true,
        profiles,
        requests,
        balances,
        invitations,
        leaveTypes,
        addRequest,
        updateRequestStatus,
        addProfile,
        removeProfile,
        addInvitation,
        removeInvitation,
        acceptInvitation,
        cancelRequest,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

