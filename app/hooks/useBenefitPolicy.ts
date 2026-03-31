// app/hooks/useBenefitPolicy.ts
import { useState, useCallback } from 'react';
import { BenefitPolicy, CreatePolicyDTO } from '../types/benefitPolicy.types';
import { benefitPolicyService } from '../services/benefitPolicy.service';

export const useBenefitPolicy = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [policies, setPolicies] = useState<BenefitPolicy[]>([]);
  const [stats, setStats] = useState<any>(null);

  // Fetch all policies
  const fetchPolicies = useCallback(async (filters?: {
    status?: string;
    type?: string;
    search?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const result = await benefitPolicyService.getPolicies(filters);
      if (result.success) {
        setPolicies(result.data);
        return result.data;
      }
      throw new Error(result.message || 'Failed to fetch policies');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const result = await benefitPolicyService.getStats();
      if (result.success) {
        setStats(result.data);
        return result.data;
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create policy
  const createPolicy = useCallback(async (data: CreatePolicyDTO) => {
    setLoading(true);
    setError(null);
    try {
      const result = await benefitPolicyService.createPolicy(data);
      if (result.success) {
        await fetchPolicies();
        await fetchStats();
        return result.data;
      }
      throw new Error(result.message || 'Failed to create policy');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPolicies, fetchStats]);

  // Update policy
  const updatePolicy = useCallback(async (id: string, data: Partial<CreatePolicyDTO>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await benefitPolicyService.updatePolicy(id, data);
      if (result.success) {
        await fetchPolicies();
        await fetchStats();
        return result.data;
      }
      throw new Error(result.message || 'Failed to update policy');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPolicies, fetchStats]);

  // Delete policy
  const deletePolicy = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await benefitPolicyService.deletePolicy(id);
      if (result.success) {
        await fetchPolicies();
        await fetchStats();
        return result;
      }
      throw new Error(result.message || 'Failed to delete policy');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPolicies, fetchStats]);

  // ✅ DISBURSE BENEFIT - This should deduct from wallet
  const disburseBenefit = useCallback(async (policyId: string, employeeIds: string[], notes?: string) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/disburse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ policyId, employeeIds, notes }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to disburse benefit');
      }
      
      // Refresh policies and stats after disbursement
      await fetchPolicies();
      await fetchStats();
      
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPolicies, fetchStats]);

  const getPolicyById = useCallback(async (id: string) => {
  setLoading(true);
  setError(null);
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch policy');
    }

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
    disburseBenefit,  // ✅ EXPORT THIS
    getPolicyById
  };
};