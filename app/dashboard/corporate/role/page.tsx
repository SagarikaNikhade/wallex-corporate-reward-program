'use client';

import React, { useState, useEffect } from 'react';
import {
  Box, Button, Card, CardContent, Typography, TextField, Grid,
  FormControl, InputLabel, Select, MenuItem, Alert, Snackbar,
  Chip, Avatar, CircularProgress, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Divider, Dialog,
  DialogTitle, DialogContent, DialogActions, Tabs, Tab, IconButton,
  Accordion, AccordionSummary, AccordionDetails, FormControlLabel,
  Checkbox, FormGroup, Badge, InputAdornment, useTheme, alpha,
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Save as SaveIcon, Security as SecurityIcon, People as PeopleIcon,
  ExpandMore as ExpandMoreIcon, Dashboard as DashboardIcon,
  Business as BusinessIcon, Assignment as AssignmentIcon,
  AccountBalanceWallet as WalletIcon, Star as StarIcon,
  Assessment as AssessmentIcon, Settings as SettingsIcon,
  Notifications as NotificationsIcon, Close as CloseIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

// ─── Modules config ────────────────────────────────────────────────
const MODULES = [
  { id: 'dashboard', name: 'Dashboard', icon: <DashboardIcon />, actions: ['view'] },
  { id: 'employees', name: 'Employees', icon: <PeopleIcon />, actions: ['view', 'create', 'edit', 'delete', 'import', 'export'] },
  { id: 'departments', name: 'Departments', icon: <BusinessIcon />, actions: ['view', 'create', 'edit', 'delete'] },
  { id: 'designations', name: 'Designations', icon: <AssignmentIcon />, actions: ['view', 'create', 'edit', 'delete'] },
  { id: 'wallet', name: 'Wallet', icon: <WalletIcon />, actions: ['view', 'add_points', 'deduct_points', 'view_transactions'] },
  { id: 'rewards', name: 'Rewards', icon: <StarIcon />, actions: ['view', 'create', 'edit', 'delete', 'approve'] },
  { id: 'reports', name: 'Reports', icon: <AssessmentIcon />, actions: ['view', 'export'] },
  { id: 'settings', name: 'Settings', icon: <SettingsIcon />, actions: ['view', 'edit'] },
  { id: 'roles', name: 'Roles', icon: <SecurityIcon />, actions: ['view', 'create', 'edit', 'delete', 'assign'] },
  { id: 'notifications', name: 'Notifications', icon: <NotificationsIcon />, actions: ['view', 'send'] },
];

const EMPTY_FORM = { name: '', description: '', permissions: {} as Record<string, string[]> };

export default function RoleManagementPage() {
  const theme = useTheme();
  const router = useRouter();
  const [tab, setTab] = useState(0);
  const [roles, setRoles] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [assignDialog, setAssignDialog] = useState(false);
  const [editingRole, setEditingRole] = useState<any>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [selectedRoleName, setSelectedRoleName] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const getToken = () => localStorage.getItem('token');
  
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  });

  const showSnackbar = (message: string, severity: 'success' | 'error') =>
    setSnackbar({ open: true, message, severity });

  // ─── Check Authentication ─────────────────────────────────────
  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  // ─── Fetch Roles ─────────────────────────────────────────────
  const fetchRoles = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles`, {
        method: 'GET',
        headers: getHeaders(),
      });
      
      if (response.status === 401) {
        router.push('/login');
        return;
      }
      
      const data = await response.json();
      
      if (data.success) {
        setRoles(data.data);
      } else {
        showSnackbar(data.message || 'Failed to fetch roles', 'error');
      }
    } catch (error) {
      console.error('Fetch roles error:', error);
      showSnackbar('Network error. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ─── Fetch Employees ─────────────────────────────────────────
  const fetchEmployees = async () => {
    try {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
        method: 'GET',
        headers: getHeaders(),
      });
      
      if (response.status === 401) {
        router.push('/login');
        return;
      }
      
      const data = await response.json();
      
      if (data.success) {
        setEmployees(data.data);
      }
    } catch (error) {
      console.error('Fetch employees error:', error);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchEmployees();
  }, []);

  // ─── Permission helpers ────────────────────────────────────────
  const toggleAction = (moduleId: string, action: string) => {
    setForm(f => {
      const current = f.permissions[moduleId] || [];
      const updated = current.includes(action)
        ? current.filter(a => a !== action)
        : [...current, action];
      const permissions = { ...f.permissions };
      if (updated.length === 0) delete permissions[moduleId];
      else permissions[moduleId] = updated;
      return { ...f, permissions };
    });
  };

  const toggleAll = (moduleId: string, actions: string[]) => {
    setForm(f => {
      const current = f.permissions[moduleId] || [];
      const allSelected = actions.every(a => current.includes(a));
      const permissions = { ...f.permissions };
      if (allSelected) delete permissions[moduleId];
      else permissions[moduleId] = actions;
      return { ...f, permissions };
    });
  };

  // ─── CRUD Operations ──────────────────────────────────────────
  const openDialog = (role?: any) => {
    if (role) {
      setEditingRole(role);
      const permissions: Record<string, string[]> = {};
      role.permissions?.forEach((p: any) => {
        permissions[p.module] = p.actions;
      });
      setForm({ name: role.name, description: role.description || '', permissions });
    } else {
      setEditingRole(null);
      setForm(EMPTY_FORM);
    }
    setDialog(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      showSnackbar('Role name is required', 'error');
      return;
    }
    
    setSubmitting(true);
    try {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      
      const permissions = Object.entries(form.permissions).map(([module, actions]) => ({ 
        module, 
        actions 
      }));
      
      const payload = { 
        name: form.name.trim(), 
        description: form.description, 
        permissions 
      };
      
      const url = editingRole
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${editingRole._id}`
        : `${process.env.NEXT_PUBLIC_SERVER_URL}/roles`;
      
      const method = editingRole ? 'PUT' : 'POST';

      const response = await fetch(url, { 
        method, 
        headers: getHeaders(), 
        body: JSON.stringify(payload) 
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to save role');
      }

      showSnackbar(`Role ${editingRole ? 'updated' : 'created'} successfully`, 'success');
      setDialog(false);
      fetchRoles();
      
    } catch (error: any) {
      console.error('Save role error:', error);
      showSnackbar(error.message || 'Failed to save role', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (role: any) => {
    if (!confirm(`Delete role "${role.name}"? This action cannot be undone.`)) return;
    
    try {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${role._id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete role');
      }
      
      showSnackbar(`Role "${role.name}" deleted successfully`, 'success');
      fetchRoles();
      
    } catch (error: any) {
      console.error('Delete role error:', error);
      showSnackbar(error.message || 'Failed to delete role', 'error');
    }
  };

  const handleAssign = async () => {
    if (!selectedEmployee || !selectedRoleName) {
      showSnackbar('Please select an employee and a role', 'error');
      return;
    }
    
    try {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles/assign`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ 
          employeeId: selectedEmployee._id, 
          roleName: selectedRoleName 
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to assign role');
      }
      
      showSnackbar(`Role "${selectedRoleName}" assigned to ${selectedEmployee.firstName} ${selectedEmployee.lastName}`, 'success');
      setAssignDialog(false);
      fetchEmployees();
      setSelectedEmployee(null);
      setSelectedRoleName('');
      
    } catch (error: any) {
      console.error('Assign role error:', error);
      showSnackbar(error.message || 'Failed to assign role', 'error');
    }
  };

  const filteredEmployees = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Role Management</Typography>
          <Typography variant="body2" color="text.secondary">Create roles and assign them to employees</Typography>
        </Box>
        {tab === 0 && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => openDialog()}>
            Create Role
          </Button>
        )}
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Roles" icon={<SecurityIcon fontSize="small" />} iconPosition="start" />
          <Tab label="Assign to Employees" icon={<PeopleIcon fontSize="small" />} iconPosition="start" />
        </Tabs>
      </Box>

      {/* ── Roles Tab ─────────────────────────────────────────── */}
      {tab === 0 && (
        loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : roles.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <SecurityIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
            <Typography color="text.secondary" gutterBottom>No roles created yet</Typography>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => openDialog()}>
              Create First Role
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {roles.map(role => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={role._id}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card sx={{ borderRadius: 3, height: '100%' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', width: 36, height: 36 }}>
                            <SecurityIcon fontSize="small" />
                          </Avatar>
                          <Typography variant="subtitle1" fontWeight={700}>{role.name}</Typography>
                        </Box>
                        <Chip label={`${role.permissions?.length || 0} modules`} size="small" variant="outlined" />
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                        {role.description || 'No description'}
                      </Typography>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                        {role.permissions?.slice(0, 3).map((p: any) => (
                          <Chip key={p.module} label={p.module} size="small" sx={{ fontSize: 11 }} />
                        ))}
                        {role.permissions?.length > 3 && (
                          <Chip label={`+${role.permissions.length - 3}`} size="small" variant="outlined" />
                        )}
                      </Box>

                      <Divider sx={{ mb: 2 }} />

                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" startIcon={<EditIcon />} onClick={() => openDialog(role)}>
                          Edit
                        </Button>
                        <Button 
                          size="small" 
                          color="error" 
                          startIcon={<DeleteIcon />} 
                          onClick={() => handleDelete(role)}
                          disabled={role.name === 'super-admin'} // Prevent deleting super admin role if exists
                        >
                          Delete
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        )
      )}

      {/* ── Assign Tab ────────────────────────────────────────── */}
      {tab === 1 && (
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <TextField
              placeholder="Search employees..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              size="small"
              fullWidth
              sx={{ mb: 2 }}
              InputProps={{ 
                startAdornment: <InputAdornment position="start"><PeopleIcon fontSize="small" /></InputAdornment> 
              }}
            />
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
                  <TableRow>
                    <TableCell>Employee</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Current Role</TableCell>
                    <TableCell align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredEmployees.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                        <Typography color="text.secondary">No employees found</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredEmployees.map(emp => (
                      <TableRow key={emp._id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                              {emp.firstName?.charAt(0) || '?'}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={500}>
                                {emp.firstName} {emp.lastName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {emp.email}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>{emp.department || '—'}</TableCell>
                        <TableCell>
                          {emp.role ? (
                            <Chip label={emp.role} size="small" color="primary" variant="outlined" />
                          ) : (
                            <Typography variant="caption" color="text.disabled">No role</Typography>
                          )}
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => {
                              setSelectedEmployee(emp);
                              setSelectedRoleName(emp.role || '');
                              setAssignDialog(true);
                            }}
                          >
                            {emp.role ? 'Change Role' : 'Assign Role'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* ── Create / Edit Role Dialog ─────────────────────────── */}
      <Dialog 
        open={dialog} 
        onClose={() => setDialog(false)} 
        maxWidth="md" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700}>
            {editingRole ? 'Edit Role' : 'Create Role'}
          </Typography>
          <IconButton onClick={() => setDialog(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Role Name *"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                fullWidth
                placeholder="e.g. HR Manager, Finance Admin"
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Description"
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                fullWidth
                placeholder="Brief description of this role"
                multiline
                rows={2}
              />
            </Grid>

            <Grid size={12}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Permissions
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                Select which modules and actions this role can access
              </Typography>

              {MODULES.map(mod => (
                <Accordion 
                  key={mod.id} 
                  sx={{ mb: 1, borderRadius: '8px !important', 
                    '&:before': { display: 'none' } 
                  }}
                  defaultExpanded={!!form.permissions[mod.id]}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                      <Box sx={{ color: 'primary.main', display: 'flex' }}>{mod.icon}</Box>
                      <Typography variant="body2" fontWeight={600}>{mod.name}</Typography>
                      {form.permissions[mod.id]?.length > 0 && (
                        <Chip 
                          label={`${form.permissions[mod.id].length} selected`} 
                          size="small" 
                          color="primary" 
                          sx={{ ml: 1 }} 
                        />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={mod.actions.every(a => form.permissions[mod.id]?.includes(a))}
                          indeterminate={
                            form.permissions[mod.id]?.length > 0 &&
                            form.permissions[mod.id]?.length < mod.actions.length
                          }
                          onChange={() => toggleAll(mod.id, mod.actions)}
                        />
                      }
                      label={<Typography variant="body2" fontWeight={500}>Select All</Typography>}
                    />
                    <Divider sx={{ my: 1 }} />
                    <FormGroup row>
                      {mod.actions.map(action => (
                        <FormControlLabel
                          key={action}
                          control={
                            <Checkbox
                              size="small"
                              checked={form.permissions[mod.id]?.includes(action) || false}
                              onChange={() => toggleAction(mod.id, action)}
                            />
                          }
                          label={<Typography variant="body2">{action.replace('_', ' ')}</Typography>}
                        />
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setDialog(false)} variant="outlined">Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSave} 
            disabled={submitting} 
            startIcon={submitting ? <CircularProgress size={20} /> : <SaveIcon />}
          >
            {submitting ? 'Saving...' : editingRole ? 'Update Role' : 'Create Role'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Assign Role Dialog ────────────────────────────────── */}
      <Dialog 
        open={assignDialog} 
        onClose={() => {
          setAssignDialog(false);
          setSelectedEmployee(null);
          setSelectedRoleName('');
        }} 
        maxWidth="xs" 
        fullWidth
      >
        <DialogTitle>Assign Role</DialogTitle>
        <DialogContent>
          {selectedEmployee && (
            <Box sx={{ 
              mb: 2, 
              p: 2, 
              borderRadius: 2, 
              bgcolor: alpha(theme.palette.primary.main, 0.04), 
              border: `1px solid ${theme.palette.divider}` 
            }}>
              <Typography variant="body2" fontWeight={600}>
                {selectedEmployee.firstName} {selectedEmployee.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {selectedEmployee.email}
              </Typography>
            </Box>
          )}
          
          <FormControl fullWidth>
            <InputLabel>Select Role</InputLabel>
            <Select
              value={selectedRoleName}
              label="Select Role"
              onChange={e => setSelectedRoleName(e.target.value)}
            >
              {roles.map(role => (
                <MenuItem key={role._id} value={role.name}>
                  {role.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          {selectedRoleName && selectedEmployee?.role === selectedRoleName && (
            <Alert severity="info" sx={{ mt: 2 }}>
              This employee already has this role. Assigning again will update their role.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => {
              setAssignDialog(false);
              setSelectedEmployee(null);
              setSelectedRoleName('');
            }} 
            variant="outlined"
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleAssign} 
            disabled={!selectedRoleName}
          >
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity={snackbar.severity} 
          onClose={() => setSnackbar(s => ({ ...s, open: false }))}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}