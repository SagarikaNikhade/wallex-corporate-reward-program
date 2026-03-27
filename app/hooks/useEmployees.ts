import { useState, useEffect, useCallback } from 'react';
import { roleService } from '../services/roleService';
import { Employee } from '../types/role.types';

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await roleService.getEmployees();
      setEmployees(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, []);

  const assignRole = useCallback(async (employeeId: string, roleName: string) => {
    try {
      setError(null);
      await roleService.assignRole({ employeeId, roleName });
      
      // Update local state
      setEmployees(prev => prev.map(emp => 
        emp._id === employeeId ? { ...emp, role: roleName } : emp
      ));
      
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Failed to assign role');
      return { success: false, error: err.message };
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    assignRole,
  };
};