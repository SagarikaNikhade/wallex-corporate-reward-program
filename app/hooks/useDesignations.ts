// app/hooks/useDesignations.ts
import { useState, useCallback } from 'react';

interface Designation {
  _id: string;
  name: string;
  description?: string;
  department?: string;
  level?: 'junior' | 'mid' | 'senior' | 'lead' | 'manager' | 'director' | 'c-level';
  status: 'active' | 'inactive';
}

interface UseDesignationsReturn {
  designations: Designation[];
  loading: boolean;
  error: string | null;
  fetchDesignations: (department?: string) => Promise<void>;
  createDesignation: (data: { name: string; description?: string; department?: string; level?: string }) => Promise<any>;
  updateDesignation: (id: string, data: Partial<Designation>) => Promise<any>;
  deleteDesignation: (id: string) => Promise<void>;
}

export const useDesignations = (): UseDesignationsReturn => {
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDesignations = useCallback(async (department?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const url = department 
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/designations?department=${encodeURIComponent(department)}`
        : `${process.env.NEXT_PUBLIC_SERVER_URL}/designations`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch designations');
      }

      const result = await response.json();
      setDesignations(result.data || []);
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createDesignation = useCallback(async (data: { name: string; description?: string; department?: string; level?: string }) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to create designation');
      }

      await fetchDesignations();
      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchDesignations]);

  const updateDesignation = useCallback(async (id: string, data: Partial<Designation>) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update designation');
      }

      await fetchDesignations();
      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchDesignations]);

  const deleteDesignation = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete designation');
      }

      await fetchDesignations();
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchDesignations]);

  return {
    designations,
    loading,
    error,
    fetchDesignations,
    createDesignation,
    updateDesignation,
    deleteDesignation,
  };
};