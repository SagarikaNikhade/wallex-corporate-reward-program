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
  Close as CloseIcon, CheckCircle as CheckCircleIcon, AutoAwesome as AutoIcon, Cancel as CancelIcon, People as PeopleIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import AssignEmployeesModal from './create/Assignemployeesmodal';
import EmployeeListModal from './create/EmployeeListModal';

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
  const { policies, stats, loading, error, fetchPolicies, fetchStats, deletePolicy, disburseBenefit, assignEmployees, runNow } = useBenefitPolicy();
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
  const [policyToReverse, setPolicyToReverse] = useState<any>(null);
  const [reversing, setReversing] = useState(false);

  // Assign employee
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedPolicyForAssign, setSelectedPolicyForAssign] = useState<any>(null);
  const [runningPolicyId, setRunningPolicyId] = useState<string | null>(null);

  const [employeeListModalOpen, setEmployeeListModalOpen] = useState(false);
  const [selectedPolicyForList, setSelectedPolicyForList] = useState<any>(null);
  const [assignedEmployeesList, setAssignedEmployeesList] = useState<any[]>([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  const handleAssignEmployees = async (policyId: string, data: any) => {
    await assignEmployees(policyId, data);
    await loadData();
    setSnackbar({ open: true, message: 'Employees assigned successfully!', severity: 'success' });
  };

  const handleRunNow = async (policyId: string) => {
    setRunningPolicyId(policyId);
    try {
      await runNow(policyId);
      await loadData();
      setSnackbar({ open: true, message: 'Benefits disbursed successfully!', severity: 'success' });
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
    } finally {
      setRunningPolicyId(null);
    }
  };

  const fetchAssignedEmployees = async (policy: any) => {
    setLoadingEmployees(true);
    try {
      const token = localStorage.getItem('token');

      // First, get all disbursements for this policy
      const disbursementsResponse = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/${policy._id}/disbursements?limit=1000`,
        {
          headers: { 'Authorization': `Bearer ${token}` },
        }
      );

      const disbursementsData = await disbursementsResponse.json();

      if (!disbursementsResponse.ok) {
        throw new Error(disbursementsData.message || 'Failed to fetch disbursements');
      }

      console.log("disbursementsData", disbursementsData)

      // Extract unique employee information from disbursements
      const employeeMap = new Map();

      disbursementsData.data?.forEach((disbursement: any) => {
        if (!employeeMap.has(disbursement.employeeId)) {
          employeeMap.set(disbursement.employeeId, {
            _id: disbursement.employeeId,
            firstName: disbursement.employeeName?.split(' ')[0] || 'Unknown',
            lastName: disbursement.employeeName?.split(' ')[1] || '',
            email: disbursement.employeeEmail || '',
            department: disbursement.employeeDepartment || '—',
            designation: disbursement.employeeDesignation || '—',
            status: disbursement.isReversed ? 'reversed' : 'completed',
            disbursedAt: disbursement.disbursedAt,
            amount: disbursement.amount,
          });
        }
      });

      setAssignedEmployeesList(Array.from(employeeMap.values()));

    } catch (error) {
      console.error('Error fetching assigned employees:', error);
      setSnackbar({ open: true, message: 'Failed to fetch assigned employees', severity: 'error' });
    } finally {
      setLoadingEmployees(false);
    }
  };

  // Handle click on Assigned count
  const handleAssignedClick = async (policy: any) => {
    console.log("okatdfsghjk")
    setSelectedPolicyForList(policy);
    await fetchAssignedEmployees(policy);
    setEmployeeListModalOpen(true);
  };

  // Handle reverse for single employee
  const handleReverseEmployee = async (employeeId: string, employeeName: string, reverseReason:string) => {
    console.log("reverseReason", reverseReason)
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/reverse-employee`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          policyId: selectedPolicyForList._id,
          employeeId,
          reason: reverseReason,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setSnackbar({ open: true, message: `Benefit reversed for ${employeeName}`, severity: 'success' });
      await fetchAssignedEmployees(selectedPolicyForList);
      await loadData();
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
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
                  <Card sx={{ height: '100%', borderRadius: 3, position: 'relative' }} onClick={() => handleAssignedClick(policy)}>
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
                        <Box
                          sx={{ cursor: 'pointer' }}
                          // onClick={() => handleAssignedClick(policy)}
                        >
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

                        <Button
                          size="small"
                          startIcon={<DeleteIcon />}
                          color="error"
                          onClick={() => handleDelete(policy._id)}
                        >
                          Delete
                        </Button>
                        {/* ✅ Assign Employees Button - Always visible, pulsing for draft */}
                        <Button
                          size="small"
                          startIcon={<PeopleIcon />}
                          color={policy.status === 'draft' ? 'warning' : 'primary'}
                          onClick={() => {
                            setSelectedPolicyForAssign(policy);
                            setAssignModalOpen(true);
                          }}
                          sx={{
                            animation: policy.status === 'draft' ? 'pulse 2s infinite' : 'none',
                            '@keyframes pulse': {
                              '0%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.4)' },
                              '70%': { boxShadow: '0 0 0 10px rgba(245, 158, 11, 0)' },
                              '100%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0)' },
                            },
                          }}
                        >
                          Assign Employees
                        </Button>
                        {/* ✅ Run Now Button - Only for MANUAL + ACTIVE policies */}
                        {isActive && policy.scheduleMode === 'manual' && (
                          <Button
                            size="small"
                            startIcon={runningPolicyId === policy._id ? <CircularProgress size={16} /> : <RedeemIcon />}
                            color="success"
                            onClick={() => handleRunNow(policy._id)}
                            disabled={runningPolicyId === policy._id}
                          >
                            Run Now
                          </Button>
                        )}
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

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>


      {/* Add the Assign Modal at the bottom */}
      {selectedPolicyForAssign && (
        <AssignEmployeesModal
          open={assignModalOpen}
          onClose={() => {
            setAssignModalOpen(false);
            setSelectedPolicyForAssign(null);
          }}
          policy={selectedPolicyForAssign}
          onAssign={handleAssignEmployees}
        />
      )}

      <EmployeeListModal
        open={employeeListModalOpen}
        onClose={() => {
          setEmployeeListModalOpen(false);
          setSelectedPolicyForList(null);
          setAssignedEmployeesList([]);
        }}
        policy={selectedPolicyForList}
        assignedEmployees={assignedEmployeesList}
        onReverseEmployee={handleReverseEmployee}
        onUpdateAssignments={() => {
          // Close this modal and open assign modal
          setEmployeeListModalOpen(false);
          setSelectedPolicyForAssign(selectedPolicyForList);
          setAssignModalOpen(true);
        }}
        loading={loadingEmployees}
      />
    </Box>
  );
}