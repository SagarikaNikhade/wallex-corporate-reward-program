// 'use client';

// import React, { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
// import { useEmployees } from '@/app/hooks/useEmployees';
// import {
//   Box, Button, Card, CardContent, Typography, TextField,
//   InputAdornment, IconButton, Chip, Avatar, Grid, FormControl,
//   InputLabel, Select, MenuItem, Alert, Snackbar, LinearProgress,
//   useTheme, alpha, Tooltip, CircularProgress, Dialog,
//   DialogTitle, DialogContent, DialogActions, Autocomplete,
//   Paper, Divider,
// } from '@mui/material';
// import {
//   Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
//   Search as SearchIcon, Redeem as RedeemIcon,
//   Close as CloseIcon, CheckCircle as CheckCircleIcon, AutoAwesome as AutoIcon, Cancel as CancelIcon,
// } from '@mui/icons-material';
// import { motion } from 'framer-motion';

// const benefitTypes = [
//   { value: 'joining_bonus', label: 'Joining Bonus', color: '#f59e0b' },
//   { value: 'annual_bonus', label: 'Annual Bonus', color: '#ef4444' },
//   { value: 'performance_bonus', label: 'Performance Bonus', color: '#8b5cf6' },
//   { value: 'referral_bonus', label: 'Referral Bonus', color: '#ec489a' },
//   { value: 'festival_bonus', label: 'Festival Bonus', color: '#14b8a6' },
//   { value: 'retention_bonus', label: 'Retention Bonus', color: '#f97316' },
//   { value: 'custom', label: 'Custom', color: '#6366f1' },
// ];

// export default function BenefitPolicyPage() {
//   const theme = useTheme();
//   const router = useRouter();
//   const { policies, stats, loading, error, fetchPolicies, fetchStats, deletePolicy, disburseBenefit } = useBenefitPolicy();
//   const { employees, fetchEmployees } = useEmployees();

//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedType, setSelectedType] = useState('all');
//   const [selectedStatus, setSelectedStatus] = useState('all');
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

//   // Disburse Dialog State
//   const [disburseDialogOpen, setDisburseDialogOpen] = useState(false);
//   const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
//   const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);
//   const [disburseNotes, setDisburseNotes] = useState('');
//   const [disbursing, setDisbursing] = useState(false);

//   // Add state for reverse dialog
//   const [reverseDialogOpen, setReverseDialogOpen] = useState(false);
//   const [selectedDisbursement, setSelectedDisbursement] = useState<any>(null);
//   const [reverseReason, setReverseReason] = useState('');
//   const [reversing, setReversing] = useState(false);

// const handleReverse = async () => {
//   if (!reverseReason.trim()) {
//     setSnackbar({ open: true, message: 'Please provide a reason for reversal', severity: 'error' });
//     return;
//   }

//   setReversing(true);
//   try {
//     const token = localStorage.getItem('token');
    
//     // If reversing a specific disbursement
//     const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/bulk-reverse`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         policyId: selectedPolicy?._id,
//         employeeIds: [], // Leave empty to reverse all? Or get from somewhere
//         reason: reverseReason,
//       }),
//     });

//     const data = await response.json();
//     if (!response.ok) throw new Error(data.message);

//     setSnackbar({ open: true, message: 'Benefit reversed successfully', severity: 'success' });
//     setReverseDialogOpen(false);
//     setReverseReason('');
//     setSelectedPolicy(null);
//     loadData(); // Refresh data
//   } catch (err: any) {
//     setSnackbar({ open: true, message: err.message, severity: 'error' });
//   } finally {
//     setReversing(false);
//   }
// };

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     await Promise.all([
//       fetchPolicies(),
//       fetchStats(),
//       fetchEmployees(),
//     ]);
//   };

//   const handleDelete = async (id: string) => {
//     if (confirm('Are you sure you want to delete this policy?')) {
//       try {
//         await deletePolicy(id);
//         setSnackbar({ open: true, message: 'Policy deleted successfully', severity: 'success' });
//       } catch (err: any) {
//         setSnackbar({ open: true, message: err.message, severity: 'error' });
//       }
//     }
//   };

//   const handleDisburse = async () => {
//     if (!selectedPolicy || selectedEmployees.length === 0) {
//       setSnackbar({ open: true, message: 'Please select employees', severity: 'error' });
//       return;
//     }

//     setDisbursing(true);
//     try {
//       const employeeIds = selectedEmployees.map(emp => emp._id);
//       await disburseBenefit(selectedPolicy._id, employeeIds, disburseNotes);

//       setSnackbar({
//         open: true,
//         message: `✅ Successfully disbursed to ${selectedEmployees.length} employee(s)! Wallet balance updated.`,
//         severity: 'success'
//       });

//       setDisburseDialogOpen(false);
//       setSelectedPolicy(null);
//       setSelectedEmployees([]);
//       setDisburseNotes('');

//       // Refresh data to show updated stats and wallet balance
//       await loadData();

//     } catch (err: any) {
//       setSnackbar({ open: true, message: err.message || 'Failed to disburse', severity: 'error' });
//     } finally {
//       setDisbursing(false);
//     }
//   };

//   const openDisburseDialog = (policy: any) => {
//     setSelectedPolicy(policy);
//     setSelectedEmployees([]);
//     setDisburseNotes('');
//     setDisburseDialogOpen(true);
//   };

//   const filteredPolicies = policies.filter(policy => {
//     const matchesSearch = policy.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       policy.title?.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesType = selectedType === 'all' || policy.type === selectedType;
//     const matchesStatus = selectedStatus === 'all' || policy.status === selectedStatus;
//     return matchesSearch && matchesType && matchesStatus;
//   });

//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//     }).format(amount);
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//         <Box>
//           <Typography variant="h4" fontWeight="600">Benefit Policies</Typography>
//           <Typography variant="body1" color="text.secondary">
//             Create policies and disburse benefits to employees
//           </Typography>
//         </Box>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
//           sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` }}
//         >
//           Create Policy
//         </Button>
//       </Box>

//       {/* Stats Cards */}
//       {stats && (
//         <Grid container spacing={3} sx={{ mb: 4 }}>
//           <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//             <Card sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 3 }}>
//               <CardContent>
//                 <Typography variant="h3" fontWeight="700">{stats.totalPolicies || 0}</Typography>
//                 <Typography variant="body2">Total Policies</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//           <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//             <Card sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), borderRadius: 3 }}>
//               <CardContent>
//                 <Typography variant="h3" fontWeight="700">{stats.activePolicies || 0}</Typography>
//                 <Typography variant="body2">Active Policies</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//           <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//             <Card sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), borderRadius: 3 }}>
//               <CardContent>
//                 <Typography variant="h3" fontWeight="700">{stats.totalAssigned?.toLocaleString() || 0}</Typography>
//                 <Typography variant="body2">Total Assigned</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//           <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//             <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), borderRadius: 3 }}>
//               <CardContent>
//                 <Typography variant="h3" fontWeight="700">{formatCurrency(stats.totalBudget || 0)}</Typography>
//                 <Typography variant="body2">Total Budget</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         </Grid>
//       )}

//       {/* Search & Filters */}
//       <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//         <TextField
//           placeholder="Search policies..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           sx={{ flex: 1, minWidth: 300 }}
//           InputProps={{
//             startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
//             endAdornment: searchQuery && (
//               <IconButton size="small" onClick={() => setSearchQuery('')}>
//                 <CloseIcon />
//               </IconButton>
//             ),
//           }}
//         />
//         <FormControl sx={{ minWidth: 180 }}>
//           <InputLabel>Benefit Type</InputLabel>
//           <Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
//             <MenuItem value="all">All Types</MenuItem>
//             {benefitTypes.map(type => (
//               <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//         <FormControl sx={{ minWidth: 130 }}>
//           <InputLabel>Status</InputLabel>
//           <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
//             <MenuItem value="all">All</MenuItem>
//             <MenuItem value="active">Active</MenuItem>
//             <MenuItem value="draft">Draft</MenuItem>
//             <MenuItem value="expired">Expired</MenuItem>
//           </Select>
//         </FormControl>
//       </Box>

//       {loading && <LinearProgress sx={{ mb: 2 }} />}
//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

//       {/* Policies Grid */}
//       {!loading && filteredPolicies.length === 0 ? (
//         <Card sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
//           <Typography variant="h6" color="text.secondary">No policies found</Typography>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
//             sx={{ mt: 2 }}
//           >
//             Create your first policy
//           </Button>
//         </Card>
//       ) : (
//         <Grid container spacing={3}>
//           {filteredPolicies.map((policy) => {
//             const benefitType = benefitTypes.find(t => t.value === policy.type);
//             const isActive = policy.status === 'active';
//             const isManualMode = policy.scheduleMode === 'manual';

//             return (
//               <Grid size={{ xs: 12, sm: 6, md: 4 }} key={policy._id}>
//                 <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
//                   <Card sx={{ height: '100%', borderRadius: 3, position: 'relative' }}>
//                     <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
//                       <Chip
//                         label={policy.status}
//                         size="small"
//                         color={policy.status === 'active' ? 'success' : policy.status === 'draft' ? 'default' : 'warning'}
//                       />
//                     </Box>
//                     <CardContent>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
//                         <Avatar sx={{ bgcolor: alpha(benefitType?.color || theme.palette.primary.main, 0.1), color: benefitType?.color || theme.palette.primary.main }}>
//                           <RedeemIcon />
//                         </Avatar>
//                         <Box>
//                           <Typography variant="h6" fontWeight="600">{policy.name}</Typography>
//                           <Typography variant="caption" color="text.secondary">{benefitType?.label}</Typography>
//                         </Box>
//                       </Box>
//                       <Typography variant="body2" fontWeight="500" sx={{ mb: 1 }}>{policy.title}</Typography>
//                       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
//                         <Chip label={policy.scheduleType?.replace('_', ' ')} size="small" variant="outlined" />
//                         <Chip label={policy.rewardType} size="small" variant="outlined" />
//                         <Chip label={`${policy.amount} ${policy.rewardType === 'points' ? 'pts' : formatCurrency(policy.amount)}`} size="small" color="primary" />
//                       </Box>
//                       <Divider sx={{ my: 1.5 }} />
//                       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">Assigned</Typography>
//                           <Typography variant="body2" fontWeight="600">{policy.totalAssigned || 0}</Typography>
//                         </Box>
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">Redeemed</Typography>
//                           <Typography variant="body2" fontWeight="600">{policy.totalRedeemed || 0}</Typography>
//                         </Box>
//                         <Tooltip title="Valid Until">
//                           <Chip
//                             label={new Date(policy.validTo).toLocaleDateString()}
//                             size="small"
//                             variant="outlined"
//                           />
//                         </Tooltip>
//                       </Box>
//                       <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
//                         <Button
//                           size="small"
//                           startIcon={<EditIcon />}
//                           onClick={() => router.push(`/dashboard/corporate/benefitPolicy/edit/${policy._id}`)}
//                         >
//                           Edit
//                         </Button>
//                         {isActive && isManualMode && (
//                           <Button
//                             size="small"
//                             startIcon={<RedeemIcon />}
//                             color="success"
//                             onClick={() => openDisburseDialog(policy)}
//                           >
//                             Disburse
//                           </Button>
//                         )}

//                         {/* ✅ For Auto mode, show info instead of Disburse button */}
//                         {isActive && !isManualMode && (
//                           <Tooltip title="Auto-disburse is enabled. Benefits will be given automatically on schedule.">
//                             <Button
//                               size="small"
//                               startIcon={<AutoIcon />}
//                               color="info"
//                               disabled
//                             >
//                               Auto
//                             </Button>
//                           </Tooltip>
//                         )}
//                         <Button
//                           size="small"
//                           startIcon={<DeleteIcon />}
//                           color="error"
//                           onClick={() => handleDelete(policy._id)}
//                         >
//                           Delete
//                         </Button>
//                         {/* ✅ Add Reverse Button */}
//                         <Button
//                           size="small"
//                           startIcon={<CancelIcon />}
//                           color="error"
//                           onClick={() => {
//                             setSelectedPolicy(policy);
//                             setReverseDialogOpen(true);
//                           }}
//                         >
//                           Reverse
//                         </Button>
//                       </Box>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               </Grid>
//             );
//           })}
//         </Grid>
//       )}

//       {/* Disburse Dialog */}
//       <Dialog open={disburseDialogOpen} onClose={() => setDisburseDialogOpen(false)} maxWidth="md" fullWidth>
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <RedeemIcon color="success" />
//             <Typography variant="h6">Disburse Benefit</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent>
//           <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
//             <Typography variant="body2">
//               <strong>Policy:</strong> {selectedPolicy?.name}<br />
//               <strong>Amount per employee:</strong> {selectedPolicy?.amount} {selectedPolicy?.rewardType === 'points' ? 'points' : formatCurrency(selectedPolicy?.amount)}<br />
//               <strong>This will deduct from your corporate wallet.</strong>
//             </Typography>
//           </Alert>

//           <Typography variant="subtitle2" gutterBottom>Select Employees *</Typography>
//           <Autocomplete
//             multiple
//             options={employees}
//             getOptionLabel={(option) => `${option.firstName} ${option.lastName} (${option.email})`}
//             value={selectedEmployees}
//             onChange={(_, newValue) => setSelectedEmployees(newValue)}
//             renderInput={(params) => (
//               <TextField {...params} placeholder="Search employees..." />
//             )}
//             sx={{ mb: 3 }}
//           />

//           <TextField
//             label="Notes (Optional)"
//             value={disburseNotes}
//             onChange={(e) => setDisburseNotes(e.target.value)}
//             fullWidth
//             multiline
//             rows={2}
//             placeholder="Add notes about this disbursement..."
//             sx={{ mb: 3 }}
//           />

//           {selectedEmployees.length > 0 && selectedPolicy && (
//             <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
//               <Typography variant="subtitle2" fontWeight={600} gutterBottom>Disbursement Summary</Typography>
//               <Grid container spacing={2}>
//                 <Grid size={6}>
//                   <Typography variant="caption" color="text.secondary">Employees</Typography>
//                   <Typography variant="body1" fontWeight={600}>{selectedEmployees.length}</Typography>
//                 </Grid>
//                 <Grid size={6}>
//                   <Typography variant="caption" color="text.secondary">Total Cost</Typography>
//                   <Typography variant="body1" fontWeight={600} color="error.main">
//                     {selectedPolicy.rewardType === 'points'
//                       ? `${selectedPolicy.amount * selectedEmployees.length} points`
//                       : formatCurrency(selectedPolicy.amount * selectedEmployees.length)
//                     }
//                   </Typography>
//                 </Grid>
//               </Grid>
//             </Paper>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDisburseDialogOpen(false)}>Cancel</Button>
//           <Button
//             variant="contained"
//             onClick={handleDisburse}
//             disabled={selectedEmployees.length === 0 || disbursing}
//             startIcon={disbursing ? <CircularProgress size={20} /> : <RedeemIcon />}
//             color="success"
//           >
//             {disbursing ? 'Disbursing...' : 'Confirm Disbursement'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* // Add Reverse Dialog */}
//       <Dialog open={reverseDialogOpen} onClose={() => setReverseDialogOpen(false)} maxWidth="sm" fullWidth>
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <CancelIcon color="error" />
//             <Typography variant="h6">Reverse Benefit</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent>
//           <Alert severity="warning" sx={{ mb: 2 }}>
//             <Typography variant="body2">
//               <strong>Policy:</strong> {selectedDisbursement?.policyName}<br />
//               <strong>Employee:</strong> {selectedDisbursement?.employeeName}<br />
//               <strong>Amount:</strong> {selectedDisbursement?.amount} {selectedDisbursement?.rewardType === 'points' ? 'points' : '₹'}<br />
//               This action will deduct points from employee and refund your wallet.
//             </Typography>
//           </Alert>

//           <TextField
//             label="Reason for Reversal *"
//             value={reverseReason}
//             onChange={(e) => setReverseReason(e.target.value)}
//             fullWidth
//             multiline
//             rows={3}
//             placeholder="Explain why this benefit is being reversed..."
//             sx={{ mb: 2 }}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setReverseDialogOpen(false)}>Cancel</Button>
//           <Button
//             variant="contained"
//             color="error"
//             onClick={handleReverse}
//             disabled={reversing || !reverseReason.trim()}
//             startIcon={reversing ? <CircularProgress size={20} /> : <CancelIcon />}
//           >
//             {reversing ? 'Reversing...' : 'Confirm Reversal'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
//       </Snackbar>
//     </Box>
//   );
// }




'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
import { useEmployees } from '@/app/hooks/useEmployees';
import {
  Box, Button, Card, CardContent, Typography, TextField,
  InputAdornment, IconButton, Chip, Avatar, Grid, FormControl,
  InputLabel, Select, MenuItem, Alert, Snackbar, LinearProgress,
  useTheme, alpha, Tooltip, CircularProgress, Dialog,
  DialogTitle, DialogContent, DialogActions, Autocomplete,
  Paper, Divider,
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Search as SearchIcon, Redeem as RedeemIcon,
  Close as CloseIcon, CheckCircle as CheckCircleIcon, AutoAwesome as AutoIcon, Cancel as CancelIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const benefitTypes = [
  { value: 'joining_bonus', label: 'Joining Bonus', color: '#f59e0b' },
  { value: 'annual_bonus', label: 'Annual Bonus', color: '#ef4444' },
  { value: 'performance_bonus', label: 'Performance Bonus', color: '#8b5cf6' },
  { value: 'referral_bonus', label: 'Referral Bonus', color: '#ec489a' },
  { value: 'festival_bonus', label: 'Festival Bonus', color: '#14b8a6' },
  { value: 'retention_bonus', label: 'Retention Bonus', color: '#f97316' },
  { value: 'custom', label: 'Custom', color: '#6366f1' },
];

export default function BenefitPolicyPage() {
  const theme = useTheme();
  const router = useRouter();
  const { policies, stats, loading, error, fetchPolicies, fetchStats, deletePolicy, disburseBenefit } = useBenefitPolicy();
  const { employees, fetchEmployees } = useEmployees();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Disburse Dialog State
  const [disburseDialogOpen, setDisburseDialogOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
  const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);
  const [disburseNotes, setDisburseNotes] = useState('');
  const [disbursing, setDisbursing] = useState(false);

  // Reverse Dialog State
  const [reverseDialogOpen, setReverseDialogOpen] = useState(false);
  const [policyToReverse, setPolicyToReverse] = useState<any>(null); // ✅ Changed from selectedDisbursement
  const [reverseReason, setReverseReason] = useState('');
  const [reversing, setReversing] = useState(false);

  // ✅ Corrected handleReverse function
  const handleReverse = async () => {
    if (!reverseReason.trim()) {
      setSnackbar({ open: true, message: 'Please provide a reason for reversal', severity: 'error' });
      return;
    }

    if (!policyToReverse) {
      setSnackbar({ open: true, message: 'No policy selected for reversal', severity: 'error' });
      return;
    }

    setReversing(true);
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/bulk-reverse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          policyId: policyToReverse._id,
          employeeIds: [], // Empty array means reverse ALL employees who received this policy
          reason: reverseReason,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setSnackbar({ open: true, message: data.message || 'Benefit reversed successfully', severity: 'success' });
      setReverseDialogOpen(false);
      setReverseReason('');
      setPolicyToReverse(null);
      loadData(); // Refresh data
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
    } finally {
      setReversing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([
      fetchPolicies(),
      fetchStats(),
      fetchEmployees(),
    ]);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this policy?')) {
      try {
        await deletePolicy(id);
        setSnackbar({ open: true, message: 'Policy deleted successfully', severity: 'success' });
      } catch (err: any) {
        setSnackbar({ open: true, message: err.message, severity: 'error' });
      }
    }
  };

  const handleDisburse = async () => {
    if (!selectedPolicy || selectedEmployees.length === 0) {
      setSnackbar({ open: true, message: 'Please select employees', severity: 'error' });
      return;
    }

    setDisbursing(true);
    try {
      const employeeIds = selectedEmployees.map(emp => emp._id);
      await disburseBenefit(selectedPolicy._id, employeeIds, disburseNotes);

      setSnackbar({
        open: true,
        message: `✅ Successfully disbursed to ${selectedEmployees.length} employee(s)! Wallet balance updated.`,
        severity: 'success'
      });

      setDisburseDialogOpen(false);
      setSelectedPolicy(null);
      setSelectedEmployees([]);
      setDisburseNotes('');

      await loadData();

    } catch (err: any) {
      setSnackbar({ open: true, message: err.message || 'Failed to disburse', severity: 'error' });
    } finally {
      setDisbursing(false);
    }
  };

  const openDisburseDialog = (policy: any) => {
    setSelectedPolicy(policy);
    setSelectedEmployees([]);
    setDisburseNotes('');
    setDisburseDialogOpen(true);
  };

  // ✅ Function to open reverse dialog
  const openReverseDialog = (policy: any) => {
    setPolicyToReverse(policy);
    setReverseReason('');
    setReverseDialogOpen(true);
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || policy.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || policy.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="600">Benefit Policies</Typography>
          <Typography variant="body1" color="text.secondary">
            Create policies and disburse benefits to employees
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
          sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` }}
        >
          Create Policy
        </Button>
      </Box>

      {/* Stats Cards */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.totalPolicies || 0}</Typography>
                <Typography variant="body2">Total Policies</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.activePolicies || 0}</Typography>
                <Typography variant="body2">Active Policies</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.totalAssigned?.toLocaleString() || 0}</Typography>
                <Typography variant="body2">Total Assigned</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{formatCurrency(stats.totalBudget || 0)}</Typography>
                <Typography variant="body2">Total Budget</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Search & Filters */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search policies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flex: 1, minWidth: 300 }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
            endAdornment: searchQuery && (
              <IconButton size="small" onClick={() => setSearchQuery('')}>
                <CloseIcon />
              </IconButton>
            ),
          }}
        />
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Benefit Type</InputLabel>
          <Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <MenuItem value="all">All Types</MenuItem>
            {benefitTypes.map(type => (
              <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 130 }}>
          <InputLabel>Status</InputLabel>
          <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="expired">Expired</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && <LinearProgress sx={{ mb: 2 }} />}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Policies Grid */}
      {!loading && filteredPolicies.length === 0 ? (
        <Card sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
          <Typography variant="h6" color="text.secondary">No policies found</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
            sx={{ mt: 2 }}
          >
            Create your first policy
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {filteredPolicies.map((policy) => {
            const benefitType = benefitTypes.find(t => t.value === policy.type);
            const isActive = policy.status === 'active';
            const isManualMode = policy.scheduleMode === 'manual';

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={policy._id}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card sx={{ height: '100%', borderRadius: 3, position: 'relative' }}>
                    <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                      <Chip
                        label={policy.status}
                        size="small"
                        color={policy.status === 'active' ? 'success' : policy.status === 'draft' ? 'default' : 'warning'}
                      />
                    </Box>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Avatar sx={{ bgcolor: alpha(benefitType?.color || theme.palette.primary.main, 0.1), color: benefitType?.color || theme.palette.primary.main }}>
                          <RedeemIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight="600">{policy.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{benefitType?.label}</Typography>
                        </Box>
                      </Box>
                      <Typography variant="body2" fontWeight="500" sx={{ mb: 1 }}>{policy.title}</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                        <Chip label={policy.scheduleType?.replace('_', ' ')} size="small" variant="outlined" />
                        <Chip label={policy.rewardType} size="small" variant="outlined" />
                        <Chip label={`${policy.amount} ${policy.rewardType === 'points' ? 'pts' : formatCurrency(policy.amount)}`} size="small" color="primary" />
                      </Box>
                      <Divider sx={{ my: 1.5 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box>
                          <Typography variant="caption" color="text.secondary">Assigned</Typography>
                          <Typography variant="body2" fontWeight="600">{policy.totalAssigned || 0}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">Redeemed</Typography>
                          <Typography variant="body2" fontWeight="600">{policy.totalRedeemed || 0}</Typography>
                        </Box>
                        <Tooltip title="Valid Until">
                          <Chip
                            label={new Date(policy.validTo).toLocaleDateString()}
                            size="small"
                            variant="outlined"
                          />
                        </Tooltip>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => router.push(`/dashboard/corporate/benefitPolicy/edit/${policy._id}`)}
                        >
                          Edit
                        </Button>
                        {isActive && isManualMode && (
                          <Button
                            size="small"
                            startIcon={<RedeemIcon />}
                            color="success"
                            onClick={() => openDisburseDialog(policy)}
                          >
                            Disburse
                          </Button>
                        )}

                        {isActive && !isManualMode && (
                          <Tooltip title="Auto-disburse is enabled. Benefits will be given automatically on schedule.">
                            <Button
                              size="small"
                              startIcon={<AutoIcon />}
                              color="info"
                              disabled
                            >
                              Auto
                            </Button>
                          </Tooltip>
                        )}
                        
                        {/* ✅ Reverse Button - Only show for policies that have been disbursed */}
                        {(policy.totalAssigned > 0) && (
                          <Button
                            size="small"
                            startIcon={<CancelIcon />}
                            color="error"
                            onClick={() => openReverseDialog(policy)}
                          >
                            Reverse
                          </Button>
                        )}
                        
                        <Button
                          size="small"
                          startIcon={<DeleteIcon />}
                          color="error"
                          onClick={() => handleDelete(policy._id)}
                        >
                          Delete
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Disburse Dialog */}
      <Dialog open={disburseDialogOpen} onClose={() => setDisburseDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <RedeemIcon color="success" />
            <Typography variant="h6">Disburse Benefit</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
            <Typography variant="body2">
              <strong>Policy:</strong> {selectedPolicy?.name}<br />
              <strong>Amount per employee:</strong> {selectedPolicy?.amount} {selectedPolicy?.rewardType === 'points' ? 'points' : formatCurrency(selectedPolicy?.amount)}<br />
              <strong>This will deduct from your corporate wallet.</strong>
            </Typography>
          </Alert>

          <Typography variant="subtitle2" gutterBottom>Select Employees *</Typography>
          <Autocomplete
            multiple
            options={employees}
            getOptionLabel={(option) => `${option.firstName} ${option.lastName} (${option.email})`}
            value={selectedEmployees}
            onChange={(_, newValue) => setSelectedEmployees(newValue)}
            renderInput={(params) => (
              <TextField {...params} placeholder="Search employees..." />
            )}
            sx={{ mb: 3 }}
          />

          <TextField
            label="Notes (Optional)"
            value={disburseNotes}
            onChange={(e) => setDisburseNotes(e.target.value)}
            fullWidth
            multiline
            rows={2}
            placeholder="Add notes about this disbursement..."
            sx={{ mb: 3 }}
          />

          {selectedEmployees.length > 0 && selectedPolicy && (
            <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Disbursement Summary</Typography>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Typography variant="caption" color="text.secondary">Employees</Typography>
                  <Typography variant="body1" fontWeight={600}>{selectedEmployees.length}</Typography>
                </Grid>
                <Grid size={6}>
                  <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                  <Typography variant="body1" fontWeight={600} color="error.main">
                    {selectedPolicy.rewardType === 'points'
                      ? `${selectedPolicy.amount * selectedEmployees.length} points`
                      : formatCurrency(selectedPolicy.amount * selectedEmployees.length)
                    }
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDisburseDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleDisburse}
            disabled={selectedEmployees.length === 0 || disbursing}
            startIcon={disbursing ? <CircularProgress size={20} /> : <RedeemIcon />}
            color="success"
          >
            {disbursing ? 'Disbursing...' : 'Confirm Disbursement'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Corrected Reverse Dialog */}
      <Dialog open={reverseDialogOpen} onClose={() => setReverseDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CancelIcon color="error" />
            <Typography variant="h6">Reverse Benefit</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Policy:</strong> {policyToReverse?.name}<br />
              <strong>Total Assigned:</strong> {policyToReverse?.totalAssigned || 0} employees<br />
              <strong>Amount per employee:</strong> {policyToReverse?.amount} {policyToReverse?.rewardType === 'points' ? 'points' : formatCurrency(policyToReverse?.amount)}<br />
              <strong>Total to Reverse:</strong> {policyToReverse?.rewardType === 'points' 
                ? `${(policyToReverse?.amount || 0) * (policyToReverse?.totalAssigned || 0)} points`
                : formatCurrency((policyToReverse?.amount || 0) * (policyToReverse?.totalAssigned || 0))
              }<br />
              This action will deduct points from all affected employees and refund your wallet.
            </Typography>
          </Alert>

          <TextField
            label="Reason for Reversal *"
            value={reverseReason}
            onChange={(e) => setReverseReason(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Explain why this benefit is being reversed..."
            sx={{ mb: 2 }}
          />
          
          <Alert severity="info" sx={{ mt: 1 }}>
            <Typography variant="caption">
              ⚠️ This will reverse benefits for ALL employees who received this policy.
              To reverse for specific employees, please use the disbursements list.
            </Typography>
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReverseDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleReverse}
            disabled={reversing || !reverseReason.trim()}
            startIcon={reversing ? <CircularProgress size={20} /> : <CancelIcon />}
          >
            {reversing ? 'Reversing...' : 'Confirm Reversal'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}