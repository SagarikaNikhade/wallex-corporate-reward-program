// 'use client';

// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Grid,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Alert,
//   Snackbar,
//   Paper,
//   Divider,
//   Chip,
//   Avatar,
//   CircularProgress,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   useTheme,
//   alpha,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormHelperText,
//   Tab,
//   Tabs,
//   Checkbox,
//   FormControlLabel,
//   FormGroup,
//   Switch,
//   Tooltip,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   ListItemSecondaryAction,
//   Collapse,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Breadcrumbs,
//   Link,
//   Badge,
//   Menu,
// } from '@mui/material';
// import {
//   ArrowBack as ArrowBackIcon,
//   Security as SecurityIcon,
//   Add as AddIcon,
//   Edit as EditIcon,
//   Delete as DeleteIcon,
//   Save as SaveIcon,
//   Close as CloseIcon,
//   CheckCircle as CheckCircleIcon,
//   Cancel as CancelIcon,
//   ExpandMore as ExpandMoreIcon,
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Work as WorkIcon,
//   AccountBalanceWallet as WalletIcon,
//   Settings as SettingsIcon,
//   Lock as LockIcon,
//   Visibility as VisibilityIcon,
//   Business as BusinessIcon,
//   Assignment as AssignmentIcon,
//   Star as StarIcon,
//   Assessment as AssessmentIcon,
//   Notifications as NotificationsIcon,
//   CloudUpload as ImportIcon,
//   CloudDownload as ExportIcon,
//   PersonAdd as PersonAddIcon,
//   GroupAdd as GroupAddIcon,
//   Shield as ShieldIcon,
//   AdminPanelSettings as AdminIcon,
//   SupervisorAccount as ManagerIcon,
//   Person as EmployeeIcon,
// } from '@mui/icons-material';
// import { useRouter } from 'next/navigation';
// import { motion } from 'framer-motion';

// interface Permission {
//   id: string;
//   name: string;
//   description: string;
//   module: string;
//   actions: string[];
// }

// interface Role {
//   _id?: string;
//   name: string;
//   description: string;
//   permissions: {
//     module: string;
//     actions: string[];
//   }[];
//   isDefault?: boolean;
//   userCount?: number;
//   createdAt?: string;
// }

// interface User {
//   _id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   role: string;
//   department: string;
// }

// const modules = [
//   { id: 'dashboard', name: 'Dashboard', icon: <DashboardIcon />, permissions: ['view'] },
//   { id: 'employees', name: 'Employee Management', icon: <PeopleIcon />, permissions: ['view', 'create', 'edit', 'delete', 'import', 'export'] },
//   { id: 'departments', name: 'Department Management', icon: <BusinessIcon />, permissions: ['view', 'create', 'edit', 'delete'] },
//   { id: 'designations', name: 'Designation Management', icon: <AssignmentIcon />, permissions: ['view', 'create', 'edit', 'delete'] },
//   { id: 'wallet', name: 'Wallet Management', icon: <WalletIcon />, permissions: ['view', 'add_points', 'deduct_points', 'view_transactions', 'bulk_operations'] },
//   { id: 'corporate_account', name: 'Corporate Account', icon: <WalletIcon />, permissions: ['view', 'add_funds', 'withdraw', 'view_transactions'] },
//   { id: 'rewards', name: 'Rewards & Recognition', icon: <StarIcon />, permissions: ['view', 'create', 'edit', 'delete', 'approve'] },
//   { id: 'reports', name: 'Reports & Analytics', icon: <AssessmentIcon />, permissions: ['view', 'export', 'schedule'] },
//   { id: 'settings', name: 'Settings', icon: <SettingsIcon />, permissions: ['view', 'edit'] },
//   { id: 'roles', name: 'Role Management', icon: <SecurityIcon />, permissions: ['view', 'create', 'edit', 'delete', 'assign'] },
//   { id: 'notifications', name: 'Notifications', icon: <NotificationsIcon />, permissions: ['view', 'send', 'manage'] },
// ];

// const defaultRoles: Role[] = [
//   {
//     name: 'Super Admin',
//     description: 'Full system access with all permissions',
//     permissions: modules.map(module => ({
//       module: module.id,
//       actions: module.permissions,
//     })),
//     isDefault: true,
//   },
//   {
//     name: 'HR Manager',
//     description: 'Manage employees, departments, and approvals',
//     permissions: [
//       { module: 'dashboard', actions: ['view'] },
//       { module: 'employees', actions: ['view', 'create', 'edit', 'import', 'export'] },
//       { module: 'departments', actions: ['view', 'create', 'edit'] },
//       { module: 'designations', actions: ['view', 'create', 'edit'] },
//       { module: 'wallet', actions: ['view', 'view_transactions'] },
//       { module: 'rewards', actions: ['view', 'create', 'edit', 'approve'] },
//       { module: 'reports', actions: ['view', 'export'] },
//     ],
//   },
//   {
//     name: 'Finance Manager',
//     description: 'Manage corporate account and wallet transactions',
//     permissions: [
//       { module: 'dashboard', actions: ['view'] },
//       { module: 'employees', actions: ['view'] },
//       { module: 'wallet', actions: ['view', 'add_points', 'deduct_points', 'view_transactions', 'bulk_operations'] },
//       { module: 'corporate_account', actions: ['view', 'add_funds', 'withdraw', 'view_transactions'] },
//       { module: 'reports', actions: ['view', 'export'] },
//     ],
//   },
//   {
//     name: 'Team Lead',
//     description: 'Manage team members and approve requests',
//     permissions: [
//       { module: 'dashboard', actions: ['view'] },
//       { module: 'employees', actions: ['view', 'edit'] },
//       { module: 'wallet', actions: ['view'] },
//       { module: 'rewards', actions: ['view', 'create', 'approve'] },
//     ],
//   },
//   {
//     name: 'Employee',
//     description: 'Basic access for regular employees',
//     permissions: [
//       { module: 'dashboard', actions: ['view'] },
//       { module: 'employees', actions: ['view'] },
//       { module: 'wallet', actions: ['view'] },
//       { module: 'rewards', actions: ['view'] },
//     ],
//   },
// ];

// export default function RoleManagementPage() {
//   const theme = useTheme();
//   const router = useRouter();

//   // States
//   const [roles, setRoles] = useState<Role[]>([]);
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
//   // Dialog states
//   const [roleDialog, setRoleDialog] = useState(false);
//   const [editingRole, setEditingRole] = useState<Role | null>(null);
//   const [assignRoleDialog, setAssignRoleDialog] = useState(false);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
//   // Form states
//   const [roleName, setRoleName] = useState('');
//   const [roleDescription, setRoleDescription] = useState('');
//   const [rolePermissions, setRolePermissions] = useState<{ [key: string]: string[] }>({});
  
//   // Tab state
//   const [tabValue, setTabValue] = useState(0);
  
//   // Search and filter
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedRole, setSelectedRole] = useState<string>('all');

//   useEffect(() => {
//     fetchRoles();
//     fetchUsers();
//   }, []);

//   const fetchRoles = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         router.push('/login');
//         return;
//       }

//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles`, {
//         method: 'GET',
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const result = await response.json();
//       if (!response.ok) {
//         throw new Error(result.message || 'Failed to fetch roles');
//       }

//       if (result.data && result.data.length > 0) {
//         setRoles(result.data);
//       } else {
//         // Initialize with default roles if none exist
//         setRoles(defaultRoles);
//       }
//     } catch (error: any) {
//       setSnackbar({
//         open: true,
//         message: error.message || 'Failed to fetch roles',
//         severity: 'error',
//       });
//       // Fallback to default roles
//       setRoles(defaultRoles);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchUsers = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return;

//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
//         method: 'GET',
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const result = await response.json();
//       if (response.ok) {
//         setUsers(result.data);
//       }
//     } catch (error) {
//       console.error('Failed to fetch users:', error);
//     }
//   };

//   const handleOpenRoleDialog = (role?: Role) => {
//     if (role) {
//       setEditingRole(role);
//       setRoleName(role.name);
//       setRoleDescription(role.description);
      
//       // Convert permissions to map
//       const permissionsMap: { [key: string]: string[] } = {};
//       role.permissions.forEach(perm => {
//         permissionsMap[perm.module] = perm.actions;
//       });
//       setRolePermissions(permissionsMap);
//     } else {
//       setEditingRole(null);
//       setRoleName('');
//       setRoleDescription('');
//       setRolePermissions({});
//     }
//     setRoleDialog(true);
//   };

//   const handlePermissionToggle = (moduleId: string, action: string) => {
//     setRolePermissions(prev => {
//       const currentActions = prev[moduleId] || [];
//       let newActions;
      
//       if (currentActions.includes(action)) {
//         newActions = currentActions.filter(a => a !== action);
//       } else {
//         newActions = [...currentActions, action];
//       }
      
//       if (newActions.length === 0) {
//         const { [moduleId]: _, ...rest } = prev;
//         return rest;
//       }
      
//       return { ...prev, [moduleId]: newActions };
//     });
//   };

//   const handleSelectAllModule = (moduleId: string, actions: string[]) => {
//     setRolePermissions(prev => {
//       const currentActions = prev[moduleId] || [];
//       const allSelected = actions.every(action => currentActions.includes(action));
      
//       if (allSelected) {
//         // Deselect all
//         const { [moduleId]: _, ...rest } = prev;
//         return rest;
//       } else {
//         // Select all
//         return { ...prev, [moduleId]: actions };
//       }
//     });
//   };

//   const handleSaveRole = async () => {
//     if (!roleName.trim()) {
//       setSnackbar({
//         open: true,
//         message: 'Role name is required',
//         severity: 'error',
//       });
//       return;
//     }

//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         router.push('/login');
//         return;
//       }

//       // Convert permissions map to array format
//       const permissions = Object.entries(rolePermissions).map(([module, actions]) => ({
//         module,
//         actions,
//       }));

//       const payload = {
//         name: roleName,
//         description: roleDescription,
//         permissions,
//       };

//       const url = editingRole
//         ? `${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${editingRole._id}`
//         : `${process.env.NEXT_PUBLIC_SERVER_URL}/roles`;
      
//       const method = editingRole ? 'PUT' : 'POST';

//       const response = await fetch(url, {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();
//       if (!response.ok) {
//         throw new Error(result.message || 'Failed to save role');
//       }

//       setSnackbar({
//         open: true,
//         message: `Role ${editingRole ? 'updated' : 'created'} successfully`,
//         severity: 'success',
//       });
      
//       setRoleDialog(false);
//       fetchRoles();
      
//     } catch (error: any) {
//       setSnackbar({
//         open: true,
//         message: error.message || 'Failed to save role',
//         severity: 'error',
//       });
//     }
//   };

//   const handleDeleteRole = async (role: Role) => {
//     if (role.isDefault) {
//       setSnackbar({
//         open: true,
//         message: 'Cannot delete default role',
//         severity: 'error',
//       });
//       return;
//     }

//     if (!confirm(`Are you sure you want to delete role "${role.name}"?`)) return;

//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return;

//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${role._id}`, {
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.message || 'Failed to delete role');
//       }

//       setSnackbar({
//         open: true,
//         message: `Role "${role.name}" deleted successfully`,
//         severity: 'success',
//       });
      
//       fetchRoles();
      
//     } catch (error: any) {
//       setSnackbar({
//         open: true,
//         message: error.message || 'Failed to delete role',
//         severity: 'error',
//       });
//     }
//   };

//   const handleAssignRole = async (userId: string, roleName: string) => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return;

//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/users/${userId}/assign-role`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ role: roleName }),
//       });

//       if (!response.ok) {
//         throw new Error('Failed to assign role');
//       }

//       setSnackbar({
//         open: true,
//         message: 'Role assigned successfully',
//         severity: 'success',
//       });
      
//       fetchUsers();
//       setAssignRoleDialog(false);
      
//     } catch (error: any) {
//       setSnackbar({
//         open: true,
//         message: error.message || 'Failed to assign role',
//         severity: 'error',
//       });
//     }
//   };

//   const getRoleColor = (roleName: string) => {
//     switch (roleName.toLowerCase()) {
//       case 'super admin':
//         return 'error';
//       case 'hr manager':
//         return 'primary';
//       case 'finance manager':
//         return 'success';
//       case 'team lead':
//         return 'warning';
//       default:
//         return 'default';
//     }
//   };

//   const getRoleIcon = (roleName: string) => {
//     switch (roleName.toLowerCase()) {
//       case 'super admin':
//         return <AdminIcon />;
//       case 'hr manager':
//         return <PeopleIcon />;
//       case 'finance manager':
//         return <WalletIcon />;
//       case 'team lead':
//         return <ManagerIcon />;
//       default:
//         return <EmployeeIcon />;
//     }
//   };

//   const filteredUsers = users.filter(user => {
//     const matchesSearch = searchQuery === '' || 
//       user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
//     const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    
//     return matchesSearch && matchesRole;
//   });

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//           <IconButton onClick={() => router.back()} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
//             <ArrowBackIcon />
//           </IconButton>
//           <Box>
//             <Typography variant="h4" fontWeight="600">Role Management</Typography>
//             <Typography variant="body1" color="text.secondary">
//               Manage roles, permissions, and user access
//             </Typography>
//           </Box>
//         </Box>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => handleOpenRoleDialog()}
//           sx={{
//             background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
//           }}
//         >
//           Create Role
//         </Button>
//       </Box>

//       {/* Tabs */}
//       <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
//         <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
//           <Tab label="Roles & Permissions" icon={<SecurityIcon />} iconPosition="start" />
//           <Tab label="User Roles" icon={<PeopleIcon />} iconPosition="start" />
//         </Tabs>
//       </Box>

//       {/* Roles & Permissions Tab */}
//       {tabValue === 0 && (
//         <>
//           {loading ? (
//             <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
//               <CircularProgress />
//             </Box>
//           ) : (
//             <Grid container spacing={3}>
//               {roles.map((role) => (
//                 <Grid size={{ xs: 12, md: 6, lg: 4 }} key={role.name}>
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <Card sx={{ 
//                       borderRadius: 3, 
//                       height: '100%',
//                       position: 'relative',
//                       overflow: 'visible',
//                       '&:hover': {
//                         boxShadow: theme.shadows[8],
//                       }
//                     }}>
//                       {role.isDefault && (
//                         <Chip
//                           label="Default"
//                           size="small"
//                           color="primary"
//                           sx={{
//                             position: 'absolute',
//                             top: -12,
//                             right: 16,
//                             zIndex: 1,
//                           }}
//                         />
//                       )}
//                       <CardContent>
//                         <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                             <Avatar sx={{ bgcolor: alpha(theme.palette[getRoleColor(role.name)]?.main || theme.palette.primary.main, 0.1) }}>
//                               {getRoleIcon(role.name)}
//                             </Avatar>
//                             <Typography variant="h6" fontWeight="600">
//                               {role.name}
//                             </Typography>
//                           </Box>
//                           <Badge badgeContent={role.userCount || 0} color="primary" max={99}>
//                             <PeopleIcon color="action" />
//                           </Badge>
//                         </Box>
                        
//                         <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                           {role.description}
//                         </Typography>
                        
//                         <Divider sx={{ my: 2 }} />
                        
//                         <Typography variant="caption" color="text.secondary" gutterBottom display="block">
//                           Permissions ({role.permissions.length} modules)
//                         </Typography>
                        
//                         <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
//                           {role.permissions.slice(0, 4).map((perm) => (
//                             <Chip
//                               key={perm.module}
//                               label={perm.module}
//                               size="small"
//                               variant="outlined"
//                               sx={{ fontSize: '0.7rem' }}
//                             />
//                           ))}
//                           {role.permissions.length > 4 && (
//                             <Chip
//                               label={`+${role.permissions.length - 4} more`}
//                               size="small"
//                               variant="outlined"
//                             />
//                           )}
//                         </Box>
                        
//                         <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
//                           <Button
//                             size="small"
//                             variant="outlined"
//                             startIcon={<EditIcon />}
//                             onClick={() => handleOpenRoleDialog(role)}
//                             disabled={role.isDefault}
//                           >
//                             Edit
//                           </Button>
//                           <Button
//                             size="small"
//                             variant="outlined"
//                             color="error"
//                             startIcon={<DeleteIcon />}
//                             onClick={() => handleDeleteRole(role)}
//                             disabled={role.isDefault}
//                           >
//                             Delete
//                           </Button>
//                           <Button
//                             size="small"
//                             variant="text"
//                             startIcon={<VisibilityIcon />}
//                             onClick={() => {
//                               setEditingRole(role);
//                               handleOpenRoleDialog(role);
//                             }}
//                           >
//                             View
//                           </Button>
//                         </Box>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 </Grid>
//               ))}
//             </Grid>
//           )}
//         </>
//       )}

//       {/* User Roles Tab */}
//       {tabValue === 1 && (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             {/* Filters */}
//             <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//               <TextField
//                 placeholder="Search users..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 size="small"
//                 sx={{ flex: 1, minWidth: 250 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <PeopleIcon fontSize="small" />
//                     </InputAdornment>
//                   ),
//                 }}
//               />
//               <FormControl size="small" sx={{ minWidth: 150 }}>
//                 <InputLabel>Filter by Role</InputLabel>
//                 <Select
//                   value={selectedRole}
//                   label="Filter by Role"
//                   onChange={(e) => setSelectedRole(e.target.value)}
//                 >
//                   <MenuItem value="all">All Roles</MenuItem>
//                   {roles.map((role) => (
//                     <MenuItem key={role.name} value={role.name}>
//                       {role.name}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Box>

//             {/* Users Table */}
//             <TableContainer>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>User</TableCell>
//                     <TableCell>Department</TableCell>
//                     <TableCell>Current Role</TableCell>
//                     <TableCell align="right">Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredUsers.map((user) => (
//                     <TableRow key={user._id} hover>
//                       <TableCell>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
//                             {user.firstName?.charAt(0)}
//                           </Avatar>
//                           <Box>
//                             <Typography variant="body2" fontWeight="500">
//                               {user.firstName} {user.lastName}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {user.email}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>
//                       <TableCell>{user.department || '—'}</TableCell>
//                       <TableCell>
//                         <Chip
//                           label={user.role || 'Employee'}
//                           size="small"
//                           color={getRoleColor(user.role || 'Employee')}
//                           icon={getRoleIcon(user.role || 'Employee')}
//                         />
//                       </TableCell>
//                       <TableCell align="right">
//                         <Button
//                           size="small"
//                           variant="outlined"
//                           startIcon={<EditIcon />}
//                           onClick={() => {
//                             setSelectedUser(user);
//                             setAssignRoleDialog(true);
//                           }}
//                         >
//                           Change Role
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </CardContent>
//         </Card>
//       )}

//       {/* Create/Edit Role Dialog */}
//       <Dialog
//         open={roleDialog}
//         onClose={() => setRoleDialog(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}
//       >
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <SecurityIcon color="primary" />
//             <Typography variant="h6">
//               {editingRole ? 'Edit Role' : 'Create New Role'}
//             </Typography>
//           </Box>
//         </DialogTitle>

//         <DialogContent dividers>
//           <Grid container spacing={3}>
//             <Grid size={12}>
//               <TextField
//                 fullWidth
//                 label="Role Name"
//                 value={roleName}
//                 onChange={(e) => setRoleName(e.target.value)}
//                 required
//                 helperText="E.g., HR Manager, Finance Admin, Team Lead"
//               />
//             </Grid>
//             <Grid size={12}>
//               <TextField
//                 fullWidth
//                 label="Description"
//                 value={roleDescription}
//                 onChange={(e) => setRoleDescription(e.target.value)}
//                 multiline
//                 rows={2}
//                 placeholder="Describe the responsibilities and access level of this role"
//               />
//             </Grid>
//             <Grid size={12}>
//               <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                 Permissions
//               </Typography>
//               <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
//                 Select the modules and actions this role can access
//               </Typography>

//               {modules.map((module) => (
//                 <Accordion key={module.id} sx={{ mb: 1 }} defaultExpanded={!!rolePermissions[module.id]}>
//                   <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
//                       {module.icon}
//                       <Typography variant="subtitle2">{module.name}</Typography>
//                       {rolePermissions[module.id] && rolePermissions[module.id].length > 0 && (
//                         <Chip
//                           label={`${rolePermissions[module.id].length} actions`}
//                           size="small"
//                           sx={{ ml: 1 }}
//                         />
//                       )}
//                     </Box>
//                   </AccordionSummary>
//                   <AccordionDetails>
//                     {/* <Box sx={{ mb: 1 }}>
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={module.permissions.every(action => 
//                               rolePermissions[module.id]?.includes(action)
//                             )}
//                             indeterminate={
//                               rolePermissions[module.id] &&
//                               rolePermissions[module.id].length > 0 &&
//                               rolePermissions[module.id].length < module.permissions.length
//                             }
//                             onChange={() => handleSelectAllModule(module.id, module.permissions)}
//                           />
//                         }
//                         label="Select All"
//                       />
//                     </Box> */}
//                     <Divider sx={{ my: 1 }} />
//                     <FormGroup row>
//                       {module.permissions.map((action) => (
//                         <FormControlLabel
//                           key={action}
//                           control={
//                             <Checkbox
//                               checked={rolePermissions[module.id]?.includes(action) || false}
//                               onChange={() => handlePermissionToggle(module.id, action)}
//                             />
//                           }
//                           label={action.charAt(0).toUpperCase() + action.slice(1)}
//                         />
//                       ))}
//                     </FormGroup>
//                   </AccordionDetails>
//                 </Accordion>
//               ))}
//             </Grid>
//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{ p: 2.5 }}>
//           <Button onClick={() => setRoleDialog(false)} variant="outlined">
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             onClick={handleSaveRole}
//             startIcon={<SaveIcon />}
//           >
//             {editingRole ? 'Update Role' : 'Create Role'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Assign Role Dialog */}
//       <Dialog
//         open={assignRoleDialog}
//         onClose={() => setAssignRoleDialog(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <PersonAddIcon color="primary" />
//             <Typography variant="h6">Assign Role to User</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent>
//           {selectedUser && (
//             <Box sx={{ mb: 3 }}>
//               <Typography variant="body2" color="text.secondary" gutterBottom>
//                 User
//               </Typography>
//               <Paper variant="outlined" sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                   <Avatar>{selectedUser.firstName?.charAt(0)}</Avatar>
//                   <Box>
//                     <Typography variant="body1" fontWeight="500">
//                       {selectedUser.firstName} {selectedUser.lastName}
//                     </Typography>
//                     <Typography variant="caption" color="text.secondary">
//                       {selectedUser.email}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Paper>
//             </Box>
//           )}
          
//           <FormControl fullWidth>
//             <InputLabel>Select Role</InputLabel>
//             <Select
//               value={selectedUser?.role || ''}
//               label="Select Role"
//               onChange={(e) => {
//                 if (selectedUser) {
//                   handleAssignRole(selectedUser._id, e.target.value);
//                 }
//               }}
//             >
//               {roles.map((role) => (
//                 <MenuItem key={role.name} value={role.name}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     {getRoleIcon(role.name)}
//                     <Box>
//                       <Typography variant="body2">{role.name}</Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         {role.description.substring(0, 50)}...
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAssignRoleDialog(false)} variant="outlined">
//             Cancel
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert severity={snackbar.severity as any} variant="filled">
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }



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

  const token = () => localStorage.getItem('token');
  const headers = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` });

  const showSnackbar = (message: string, severity: 'success' | 'error') =>
    setSnackbar({ open: true, message, severity });

  // ─── Fetch ─────────────────────────────────────────────────────

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles`, { headers: headers() });
      const data = await res.json();
      if (data.success) setRoles(data.data);
    } catch {
      showSnackbar('Failed to fetch roles', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, { headers: headers() });
      const data = await res.json();
      if (data.success) setEmployees(data.data);
    } catch {}
  };

  useEffect(() => { fetchRoles(); fetchEmployees(); }, []);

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

  // ─── CRUD ──────────────────────────────────────────────────────

  const openDialog = (role?: any) => {
    if (role) {
      setEditingRole(role);
      const permissions: Record<string, string[]> = {};
      role.permissions?.forEach((p: any) => { permissions[p.module] = p.actions; });
      setForm({ name: role.name, description: role.description || '', permissions });
    } else {
      setEditingRole(null);
      setForm(EMPTY_FORM);
    }
    setDialog(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { showSnackbar('Role name is required', 'error'); return; }
    setSubmitting(true);
    try {
      const permissions = Object.entries(form.permissions).map(([module, actions]) => ({ module, actions }));
      const payload = { name: form.name, description: form.description, permissions };
      const url = editingRole
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${editingRole._id}`
        : `${process.env.NEXT_PUBLIC_SERVER_URL}/roles`;
      const method = editingRole ? 'PUT' : 'POST';

      const res = await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      showSnackbar(`Role ${editingRole ? 'updated' : 'created'} successfully`, 'success');
      setDialog(false);
      fetchRoles();
    } catch (e: any) {
      showSnackbar(e.message || 'Failed to save role', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (role: any) => {
    if (!confirm(`Delete role "${role.name}"?`)) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${role._id}`, {
        method: 'DELETE', headers: headers(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showSnackbar('Role deleted', 'success');
      fetchRoles();
    } catch (e: any) {
      showSnackbar(e.message || 'Failed to delete', 'error');
    }
  };

  const handleAssign = async () => {
    if (!selectedEmployee || !selectedRoleName) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles/assign`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({ employeeId: selectedEmployee._id, roleName: selectedRoleName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showSnackbar('Role assigned successfully', 'success');
      setAssignDialog(false);
      fetchEmployees();
    } catch (e: any) {
      showSnackbar(e.message || 'Failed to assign role', 'error');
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
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>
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
              <Grid item xs={12} sm={6} md={4} key={role._id}>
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
                        <Button size="small" startIcon={<EditIcon />} onClick={() => openDialog(role)}>Edit</Button>
                        <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => handleDelete(role)}>Delete</Button>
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
              InputProps={{ startAdornment: <InputAdornment position="start"><PeopleIcon fontSize="small" /></InputAdornment> }}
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
                  ) : filteredEmployees.map(emp => (
                    <TableRow key={emp._id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                            {emp.firstName?.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>{emp.firstName} {emp.lastName}</Typography>
                            <Typography variant="caption" color="text.secondary">{emp.email}</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>{emp.department || '—'}</TableCell>
                      <TableCell>
                        {emp.role
                          ? <Chip label={emp.role} size="small" color="primary" variant="outlined" />
                          : <Typography variant="caption" color="text.disabled">No role</Typography>}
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
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* ── Create / Edit Role Dialog ─────────────────────────── */}
      <Dialog open={dialog} onClose={() => setDialog(false)} maxWidth="md" fullWidth
        PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700}>
            {editingRole ? 'Edit Role' : 'Create Role'}
          </Typography>
          <IconButton onClick={() => setDialog(false)} size="small"><CloseIcon /></IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Role Name *"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                fullWidth
                placeholder="e.g. HR Manager, Finance Admin"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Description"
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                fullWidth
                placeholder="Brief description of this role"
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Permissions
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                Select which modules and actions this role can access
              </Typography>

              {MODULES.map(mod => (
                <Accordion key={mod.id} sx={{ mb: 1, borderRadius: '8px !important' }}
                  defaultExpanded={!!form.permissions[mod.id]}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                      <Box sx={{ color: 'primary.main', display: 'flex' }}>{mod.icon}</Box>
                      <Typography variant="body2" fontWeight={600}>{mod.name}</Typography>
                      {form.permissions[mod.id]?.length > 0 && (
                        <Chip label={`${form.permissions[mod.id].length} selected`} size="small" color="primary" sx={{ ml: 1 }} />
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
          <Button variant="contained" onClick={handleSave} disabled={submitting} startIcon={<SaveIcon />}>
            {submitting ? 'Saving...' : editingRole ? 'Update Role' : 'Create Role'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Assign Role Dialog ────────────────────────────────── */}
      <Dialog open={assignDialog} onClose={() => setAssignDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Assign Role</DialogTitle>
        <DialogContent>
          {selectedEmployee && (
            <Box sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), border: `1px solid ${theme.palette.divider}` }}>
              <Typography variant="body2" fontWeight={600}>
                {selectedEmployee.firstName} {selectedEmployee.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">{selectedEmployee.email}</Typography>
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
                <MenuItem key={role._id} value={role.name}>{role.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialog(false)} variant="outlined">Cancel</Button>
          <Button variant="contained" onClick={handleAssign} disabled={!selectedRoleName}>
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={4000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}