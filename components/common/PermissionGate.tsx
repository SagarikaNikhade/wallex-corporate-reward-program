import React from 'react';
import { usePermissions } from '../../app/hooks/usePermissions';

interface PermissionGateProps {
  module: string;
  action: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

const PermissionGate: React.FC<PermissionGateProps> = ({
  module,
  action,
  fallback = null,
  children,
}) => {
  const { can } = usePermissions();

  if (!can(module, action)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default PermissionGate;