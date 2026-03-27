// frontend/src/context/UserContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type UserRole = 'corporate' | 'employee' | null;
type AccessRole = 'super-admin' | 'admin' | 'hr' | 'manager' | 'employee';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  accessRole?: AccessRole;
  avatar?: string;
  userType?: string;
  companyName?: string;
  contactPerson?: any;
  permissions?: string[];  // ✅ Add permissions array
  corporateId?: string;    // ✅ Add corporate ID
  companyCode?: string;    // ✅ Add company code
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isLoading: boolean;
  logout: () => void;
  // ✅ Add these permission methods
  hasPermission: (module: string, action: string) => boolean;
  hasAnyPermission: (permissions: Array<{ module: string; action: string }>) => boolean;
  hasAllPermissions: (permissions: Array<{ module: string; action: string }>) => boolean;
  getModulePermissions: (module: string) => string[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<User | null>(null);
  const [userRole, setUserRoleState] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedRole = localStorage.getItem('userType');
      const storedPermissions = localStorage.getItem('permissions');

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        
        // If permissions are stored separately, add them to user object
        if (storedPermissions && !parsedUser.permissions) {
          parsedUser.permissions = JSON.parse(storedPermissions);
        }
        
        setUserState(parsedUser);
        setUserRoleState((storedRole as UserRole) || parsedUser.role || null);
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setUser = (user: User | null) => {
    setUserState(user);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      if (user.permissions) {
        localStorage.setItem('permissions', JSON.stringify(user.permissions));
      }
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('permissions');
    }
  };

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    if (role) {
      localStorage.setItem('userType', role);
    } else {
      localStorage.removeItem('userType');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('permissions');
    setUserState(null);
    setUserRoleState(null);
  };

  // ✅ Permission checking functions
  const hasPermission = (module: string, action: string): boolean => {
    if (!user) return false;
    
    // Super admin has all permissions
    if (user.accessRole === 'super-admin') return true;
    
    // Check if user has the specific permission
    const permissions = user.permissions || [];
    return permissions.includes(`${module}:${action}`);
  };

  const hasAnyPermission = (permissionList: Array<{ module: string; action: string }>): boolean => {
    return permissionList.some(({ module, action }) => hasPermission(module, action));
  };

  const hasAllPermissions = (permissionList: Array<{ module: string; action: string }>): boolean => {
    return permissionList.every(({ module, action }) => hasPermission(module, action));
  };

  const getModulePermissions = (module: string): string[] => {
    if (!user) return [];
    if (user.accessRole === 'super-admin') {
      // Return common actions for super admin
      return ['view', 'create', 'edit', 'delete', 'import', 'export', 'assign', 'approve'];
    }
    
    const permissions = user.permissions || [];
    return permissions
      .filter(p => p.startsWith(`${module}:`))
      .map(p => p.split(':')[1]);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        userRole,
        setUserRole,
        isLoading,
        logout,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        getModulePermissions,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};