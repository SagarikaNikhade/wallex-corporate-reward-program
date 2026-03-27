import { useState, useEffect } from 'react';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  accessRole?: string;
  permissions: string[];
}

export const usePermissions = () => {
  const [user, setUser] = useState<User | null>(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [userRole, setUserRole] = useState<string>('');

  useEffect(() => {
    const loadUser = () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setPermissions(parsedUser.permissions || []);
        setUserRole(parsedUser.role || '');
      }
    };

    loadUser();
    // Listen for storage changes (in case user logs in/out in another tab)
    window.addEventListener('storage', loadUser);
    return () => window.removeEventListener('storage', loadUser);
  }, []);

  // Check if user has specific permission
  const can = (module: string, action: string): boolean => {
    if (!user) return false;
    const normalizedRole = (userRole || user.role || user.accessRole || '').toLowerCase().trim();
    if (normalizedRole === 'super-admin' || normalizedRole === 'super admin') return true;
    return permissions.includes(`${module}:${action}`);
  };

  // Check if user has any of the given permissions
  const canAny = (permissionList: Array<{ module: string; action: string }>): boolean => {
    return permissionList.some(({ module, action }) => can(module, action));
  };

  // Check if user has all permissions
  const canAll = (permissionList: Array<{ module: string; action: string }>): boolean => {
    return permissionList.every(({ module, action }) => can(module, action));
  };

  // Get all actions for a specific module
  const getModulePermissions = (module: string): string[] => {
    return permissions
      .filter(p => p.startsWith(`${module}:`))
      .map(p => p.split(':')[1]);
  };

  // Check if user can access a module (has any action)
  const canAccessModule = (module: string): boolean => {
    return permissions.some(p => p.startsWith(`${module}:`));
  };

  return {
    user,
    permissions,
    userRole,
    can,
    canAny,
    canAll,
    getModulePermissions,
    canAccessModule,
  };
};