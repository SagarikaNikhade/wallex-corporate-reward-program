'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useUser } from './UserContext';

type CrudAction = 'create' | 'read' | 'update' | 'delete';
type ModuleName = 'employee' | 'department' | 'designation' | 'benefit' | 'corporateAccount';
type RoleName = 'admin' | 'hr' | 'manager' | 'employee';

type CrudPermission = {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
};

type PermissionMap = {
  employee: CrudPermission;
  department: CrudPermission;
  designation: CrudPermission;
  benefit: CrudPermission;
  corporateAccount: CrudPermission;
};

interface RBACContextType {
  permissions: PermissionMap | null;
  loading: boolean;
  can: (moduleName: ModuleName, action: CrudAction) => boolean;
  refetch: () => Promise<void>;
}

const RBACContext = createContext<RBACContextType | undefined>(undefined);

const emptyCrud = (): CrudPermission => ({
  create: false,
  read: false,
  update: false,
  delete: false,
});

const emptyPermissionMap = (): PermissionMap => ({
  employee: emptyCrud(),
  department: emptyCrud(),
  designation: emptyCrud(),
  benefit: emptyCrud(),
  corporateAccount: emptyCrud(),
});

export const RBACProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userRole } = useUser();
  const [permissions, setPermissions] = useState<PermissionMap | null>(null);
  const [loading, setLoading] = useState(false);

  const isCorporateSuperAdmin = useMemo(
    () => userRole === 'corporate' && user?.accessRole === 'super-admin',
    [userRole, user?.accessRole]
  );

  const refetch = async () => {
    if (!user) {
      setPermissions(null);
      return;
    }

    if (isCorporateSuperAdmin) {
      setPermissions({
        employee: { create: true, read: true, update: true, delete: true },
        department: { create: true, read: true, update: true, delete: true },
        designation: { create: true, read: true, update: true, delete: true },
        benefit: { create: true, read: true, update: true, delete: true },
        corporateAccount: { create: true, read: true, update: true, delete: true },
      });
      return;
    }

    if (userRole !== 'employee' || !user.accessRole) {
      setPermissions(emptyPermissionMap());
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setPermissions(emptyPermissionMap());
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/rbac/permissions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        setPermissions(emptyPermissionMap());
        return;
      }

      const result = await response.json();
      const roleDoc = (result?.data || []).find((item: any) => item.role === (user.accessRole as RoleName));
      setPermissions(roleDoc?.permissions || emptyPermissionMap());
    } catch (_error) {
      setPermissions(emptyPermissionMap());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, userRole, user?.accessRole]);

  const can = (moduleName: ModuleName, action: CrudAction): boolean => {
    if (isCorporateSuperAdmin) return true;
    if (!permissions) return false;
    return Boolean(permissions[moduleName]?.[action]);
  };

  return (
    <RBACContext.Provider value={{ permissions, loading, can, refetch }}>
      {children}
    </RBACContext.Provider>
  );
};

export const useRBAC = () => {
  const context = useContext(RBACContext);
  if (!context) {
    throw new Error('useRBAC must be used within RBACProvider');
  }
  return context;
};
