// app/hooks/useBenefitPolicy.ts

import { useState, useCallback } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL;

export const useBenefitPolicy = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [policies, setPolicies] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  const getToken = () => localStorage.getItem('token');
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`,
  });

  // Fetch all policies
  const fetchPolicies = useCallback(async (filters?: {
    status?: string;
    type?: string;
    search?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.type) params.append('type', filters.type);
      if (filters?.search) params.append('search', filters.search);

      const response = await fetch(`${API_BASE}/benefits?${params.toString()}`, {
        headers: getHeaders(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      setPolicies(data.data || []);
      return data.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/benefits/stats`, {
        headers: getHeaders(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      setStats(data.data);
      return data.data;
    } catch (err: any) {
      console.error('Failed to fetch stats:', err);
      throw err;
    }
  }, []);

  // Create policy
  const createPolicy = useCallback(async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update policy
  const updatePolicy = useCallback(async (id: string, data: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete policy
  const deletePolicy = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ NEW: Assign employees to policy
  const assignEmployees = useCallback(async (policyId: string, data: {
    employeeIds?: string[];
    assignmentType: 'all' | 'department' | 'designation' | 'both' | 'specific';
    assignmentFilters?: {
      departments?: string[];
      designations?: string[];
    };
  }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/assign-employees`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ policyId, ...data }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ NEW: Run Now (Manual Disbursement)
  const runNow = useCallback(async (policyId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/run-now/${policyId}`, {
        method: 'POST',
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get policy by ID
  const getPolicyById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/${id}`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Disburse benefit (manual)
  const disburseBenefit = useCallback(async (policyId: string, employeeIds: string[], notes?: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/benefits/disburse`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ policyId, employeeIds, notes }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    policies,
    stats,
    fetchPolicies,
    fetchStats,
    createPolicy,
    updatePolicy,
    deletePolicy,
    assignEmployees,
    runNow,
    getPolicyById,
    disburseBenefit,
  };
};