// frontend/src/app/roles/page.tsx
'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Tabs,
  Tab,
  Alert,
  Snackbar,
  Paper,
} from '@mui/material';
import {
  Security as SecurityIcon,
  People as PeopleIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';

// Components
import RoleList from '@/components/roles/RoleList';
import EmployeeTable from '@/components/roles/EmployeeTable';
import RoleForm from '@/components/roles/RoleForm';
import AssignRoleDialog from '@/components/roles/AssignRoleDialog';

// Hooks
import { useRoles } from '@/app/hooks/useRoles';
import { useEmployees } from '@/app/hooks/useEmployees';
import { usePermissions } from '@/app/hooks/usePermissions';

export default function RoleManagementPage() {
  const router = useRouter();
  const { can } = usePermissions();
  
  // State
  const [tabValue, setTabValue] = useState(0);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<any>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Custom hooks
  const {
    roles,
    loading: rolesLoading,
    error: rolesError,
    createRole,
    updateRole,
    deleteRole,
    fetchRoles,
  } = useRoles();

  const {
    employees,
    loading: employeesLoading,
    assignRole,
  } = useEmployees();

  // Check permissions
  const canCreateRole = can('roles', 'create');
  const canEditRole = can('roles', 'edit');
  const canDeleteRole = can('roles', 'delete');
  const canAssignRole = can('roles', 'assign');
  const canViewRoles = can('roles', 'view');

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCreateRole = async (roleData: any) => {
    const result = await createRole(roleData);
    if (result.success) {
      showSnackbar(`Role "${roleData.name}" created successfully`, 'success');
      setRoleDialogOpen(false);
    } else {
      showSnackbar(result.error || 'Failed to create role', 'error');
    }
  };

  const handleUpdateRole = async (roleData: any) => {
    if (!editingRole?._id) return;
    
    const result = await updateRole(editingRole._id, roleData);
    if (result.success) {
      showSnackbar(`Role updated successfully`, 'success');
      setRoleDialogOpen(false);
      setEditingRole(null);
    } else {
      showSnackbar(result.error || 'Failed to update role', 'error');
    }
  };

  const handleDeleteRole = async (roleId: string, roleName: string) => {
    if (!confirm(`Are you sure you want to delete role "${roleName}"?`)) return;
    
    const result = await deleteRole(roleId);
    if (result.success) {
      showSnackbar(`Role "${roleName}" deleted successfully`, 'success');
    } else {
      showSnackbar(result.error || 'Failed to delete role', 'error');
    }
  };

  const handleAssignRole = async (employeeId: string, roleName: string) => {
    const result = await assignRole(employeeId, roleName);
    if (result.success) {
      showSnackbar(`Role "${roleName}" assigned successfully`, 'success');
      setAssignDialogOpen(false);
      setSelectedEmployee(null);
    } else {
      showSnackbar(result.error || 'Failed to assign role', 'error');
    }
  };

  // If user doesn't have view permission
  if (!canViewRoles && !canAssignRole) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          You don't have permission to access this page. Please contact your administrator.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Role Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create and manage roles, assign permissions to control user access
          </Typography>
        </Box>
        
        {canCreateRole && tabValue === 0 && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setEditingRole(null);
              setRoleDialogOpen(true);
            }}
          >
            Create Role
          </Button>
        )}
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(_, v) => setTabValue(v)}
          variant="fullWidth"
        >
          <Tab
            icon={<SecurityIcon />}
            iconPosition="start"
            label="Roles & Permissions"
            disabled={!canViewRoles}
          />
          <Tab
            icon={<PeopleIcon />}
            iconPosition="start"
            label="Assign Roles to Employees"
            disabled={!canAssignRole}
          />
        </Tabs>
      </Paper>

      {/* Roles Tab */}
      {tabValue === 0 && canViewRoles && (
        <RoleList
          roles={roles}
          loading={rolesLoading}
          error={rolesError}
          canEdit={canEditRole}
          canDelete={canDeleteRole}
          onEdit={(role) => {
            setEditingRole(role);
            setRoleDialogOpen(true);
          }}
          onDelete={handleDeleteRole}
          onRefresh={fetchRoles}
        />
      )}

      {/* Assign Role Tab */}
      {tabValue === 1 && canAssignRole && (
        <EmployeeTable
          employees={employees}
          loading={employeesLoading}
          roles={roles}
          onAssignRole={(employee) => {
            setSelectedEmployee(employee);
            setAssignDialogOpen(true);
          }}
        />
      )}

      {/* Create/Edit Role Dialog */}
      <RoleForm
        open={roleDialogOpen}
        onClose={() => {
          setRoleDialogOpen(false);
          setEditingRole(null);
        }}
        onSave={editingRole ? handleUpdateRole : handleCreateRole}
        editingRole={editingRole}
        saving={false}
      />

      {/* Assign Role Dialog */}
      <AssignRoleDialog
        open={assignDialogOpen}
        onClose={() => {
          setAssignDialogOpen(false);
          setSelectedEmployee(null);
        }}
        onAssign={(roleName) => handleAssignRole(selectedEmployee!._id, roleName)}
        employee={selectedEmployee}
        roles={roles}
        assigning={false}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}