'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  IconButton,
  CircularProgress,
  Alert,
  Tooltip,
  TextField,
  alpha,
  useTheme,
} from '@mui/material';
import {
  Close as CloseIcon,
  Cancel as CancelIcon,
  PersonAdd as PersonAddIcon,
  AttachMoney as MoneyIcon,
  Stars as PointsIcon,
} from '@mui/icons-material';

interface EmployeeListModalProps {
  open: boolean;
  onClose: () => void;
  policy: any;
  assignedEmployees: any[];
  onReverseEmployee?: (employeeId: string, employeeName: string, reason: string) => void;
  onUpdateAssignments?: () => void;
  loading?: boolean;
}

export default function EmployeeListModal({
  open,
  onClose,
  policy,
  assignedEmployees,
  onReverseEmployee,
  onUpdateAssignments,
  loading = false,
}: EmployeeListModalProps) {
  const theme = useTheme();
  const [showReasonDialog, setShowReasonDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [reverseReason, setReverseReason] = useState('');

  const handleReverseClick = (employee: any) => {
    setSelectedEmployee(employee);
    setReverseReason('');
    setShowReasonDialog(true);
  };

  const handleConfirmReverse = () => {
    if (selectedEmployee && onReverseEmployee && reverseReason.trim()) {
      onReverseEmployee(
        selectedEmployee._id,
        `${selectedEmployee.firstName} ${selectedEmployee.lastName}`,
        reverseReason
      );
    }
    setShowReasonDialog(false);
    setSelectedEmployee(null);
    setReverseReason('');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatPoints = (amount: number) => {
    return `${amount.toLocaleString()} pts`;
  };

  // Get the display value for allocated amount based on reward type (PER EMPLOYEE)
  const getPerEmployeeValue = () => {
    const amount = policy?.amount || 0;
    const rewardType = policy?.rewardType || 'points';

    if (rewardType === 'points') {
      return formatPoints(amount);
    } else if (rewardType === 'cash') {
      return formatCurrency(amount);
    } else {
      return `${formatCurrency(amount)} voucher`;
    }
  };

  // Get icon for reward type
  const getRewardIcon = () => {
    const rewardType = policy?.rewardType || 'points';
    if (rewardType === 'points') {
      return <PointsIcon sx={{ fontSize: 16, color: '#f59e0b' }} />;
    } else {
      return <MoneyIcon sx={{ fontSize: 16, color: '#10b981' }} />;
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6" fontWeight="600">
                Assigned Employees - {policy?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {assignedEmployees.length} employee(s) assigned to this policy
              </Typography>
            </Box>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : assignedEmployees.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body2" color="text.secondary">
                No employees assigned to this policy yet.
              </Typography>
              {onUpdateAssignments && (
                <Button
                  variant="contained"
                  startIcon={<PersonAddIcon />}
                  onClick={onUpdateAssignments}
                  sx={{ mt: 2 }}
                >
                  Assign Employees
                </Button>
              )}
            </Box>
          ) : (
            <>


              {/* Policy Info Section - Shows per employee value clearly */}
              <Box sx={{ mt: 3, mb:2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Policy Information
                </Typography>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Reward Type</Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {policy?.rewardType === 'points' ? '⭐ Points' : policy?.rewardType === 'cash' ? '💰 Cash' : '🎫 Voucher'}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Value Per Employee</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: policy?.rewardType === 'points' ? '#f59e0b' : '#10b981' }}>
                      {getPerEmployeeValue()}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Total Employees</Typography>
                    <Typography variant="body2" fontWeight={600}>{assignedEmployees.length}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Total Value</Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#ef4444' }}>
                      {policy?.rewardType === 'points'
                        ? formatPoints((policy?.amount || 0) * assignedEmployees.length)
                        : formatCurrency((policy?.amount || 0) * assignedEmployees.length)
                      }
                    </Typography>
                  </Box>
                </Box>
              </Box>


              <TableContainer component={Paper} variant="outlined">
                <Table size="medium">
                  <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell align="center">Allocated Value <br />(Per Employee)</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {assignedEmployees.map((employee) => (
                      <TableRow key={employee._id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }}>
                              {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={500}>
                                {employee.firstName} {employee.lastName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {employee.email}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            icon={getRewardIcon()}
                            label={getPerEmployeeValue()}
                            size="small"
                            sx={{
                              bgcolor: policy?.rewardType === 'points'
                                ? alpha('#f59e0b', 0.1)
                                : alpha('#10b981', 0.1),
                              color: policy?.rewardType === 'points' ? '#f59e0b' : '#10b981',
                              fontWeight: 500,
                              '& .MuiChip-icon': {
                                color: policy?.rewardType === 'points' ? '#f59e0b' : '#10b981',
                              },
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={employee.status === 'reversed' ? 'Reversed' : 'Completed'}
                            size="small"
                            color={employee.status === 'reversed' ? 'error' : 'success'}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip title="Reverse benefit for this employee">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleReverseClick(employee)}
                              disabled={employee.status === 'reversed'}
                            >
                              <CancelIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Update Assignments Button */}
              {onUpdateAssignments && (
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                  <Button
                    variant="outlined"
                    startIcon={<PersonAddIcon />}
                    onClick={onUpdateAssignments}
                  >
                    Add More Employees
                  </Button>
                </Box>
              )}
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reverse Reason Dialog */}
      <Dialog open={showReasonDialog} onClose={() => setShowReasonDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CancelIcon color="error" />
            <Typography variant="h6">Reverse Benefit for Employee</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Employee:</strong> {selectedEmployee?.firstName} {selectedEmployee?.lastName}<br />
              <strong>Policy:</strong> {policy?.name}<br />
              <strong>Amount to Reverse:</strong> {getPerEmployeeValue()}<br />
              This action will deduct this amount from the employee and refund your wallet.
            </Typography>
          </Alert>

          <TextField
            label="Reason for Reversal *"
            value={reverseReason}
            onChange={(e) => setReverseReason(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Explain why this benefit is being reversed for this employee..."
            sx={{ mb: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowReasonDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmReverse}
            disabled={!reverseReason.trim()}
          >
            Confirm Reversal
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}