import { useState, useEffect, useCallback } from 'react';
import { roleService } from '../services/roleService';
import { Role } from '../types/role.types';

export const useRoles = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRoles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await roleService.getRoles();
      setRoles(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch roles');
    } finally {
      setLoading(false);
    }
  }, []);

  const createRole = useCallback(async (roleData: Omit<Role, '_id'>) => {
    try {
      setError(null);
      const newRole = await roleService.createRole(roleData);
      setRoles(prev => [newRole, ...prev]);
      return { success: true, role: newRole };
    } catch (err: any) {
      setError(err.message || 'Failed to create role');
      return { success: false, error: err.message };
    }
  }, []);

  const updateRole = useCallback(async (id: string, roleData: Partial<Role>) => {
    try {
      setError(null);
      const updatedRole = await roleService.updateRole(id, roleData);
      setRoles(prev => prev.map(role => role._id === id ? updatedRole : role));
      return { success: true, role: updatedRole };
    } catch (err: any) {
      setError(err.message || 'Failed to update role');
      return { success: false, error: err.message };
    }
  }, []);

  const deleteRole = useCallback(async (id: string) => {
    try {
      setError(null);
      await roleService.deleteRole(id);
      setRoles(prev => prev.filter(role => role._id !== id));
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Failed to delete role');
      return { success: false, error: err.message };
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  return {
    roles,
    loading,
    error,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole,
  };
};