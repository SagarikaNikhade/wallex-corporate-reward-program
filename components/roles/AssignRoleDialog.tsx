import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Chip,
} from '@mui/material';
import { PersonAdd as PersonAddIcon } from '@mui/icons-material';
import { Employee, Role } from '../../app/types/role.types';

interface AssignRoleDialogProps {
  open: boolean;
  onClose: () => void;
  onAssign: (roleName: string) => Promise<void>;
  employee: Employee | null;
  roles: Role[];
  assigning?: boolean;
}

const AssignRoleDialog: React.FC<AssignRoleDialogProps> = ({
  open,
  onClose,
  onAssign,
  employee,
  roles,
  assigning = false,
}) => {
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (employee) {
      setSelectedRole(employee.role || '');
    }
    setError('');
  }, [employee, open]);

  const handleAssign = async () => {
    if (!selectedRole) {
      setError('Please select a role');
      return;
    }

    try {
      await onAssign(selectedRole);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to assign role');
    }
  };

  if (!employee) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PersonAddIcon color="primary" />
          <Typography variant="h6">Assign Role to Employee</Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        {error && (
          <Alert severity="error" onClose={() => setError('')} sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Employee Info */}
        <Box
          sx={{
            mb: 3,
            p: 2,
            borderRadius: 2,
            bgcolor: 'action.hover',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
              {employee.firstName?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                {employee.firstName} {employee.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {employee.email}
              </Typography>
              {employee.department && (
                <Typography variant="caption" color="text.secondary">
                  Department: {employee.department}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>

        {/* Role Selection */}
        <FormControl fullWidth>
          <InputLabel>Select Role</InputLabel>
          <Select
            value={selectedRole}
            label="Select Role"
            onChange={(e) => setSelectedRole(e.target.value)}
            disabled={assigning}
          >
            {roles.map((role) => (
              <MenuItem key={role._id} value={role.name}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between', width: '100%' }}>
                  <Typography variant="body2">{role.name}</Typography>
                  <Chip
                    label={`${role.permissions?.length || 0} modules`}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {selectedRole && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Role Description:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {roles.find(r => r.name === selectedRole)?.description || 'No description'}
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={assigning}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleAssign}
          disabled={assigning || !selectedRole}
        >
          {assigning ? 'Assigning...' : 'Assign Role'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignRoleDialog;