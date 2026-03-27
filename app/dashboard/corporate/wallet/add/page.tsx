'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  Chip,
  Avatar,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormHelperText,
  Tab,
  Tabs,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  AccountBalanceWallet as WalletIcon,
  Add as AddIcon,
  History as HistoryIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Receipt as ReceiptIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Payment as PaymentIcon,
  CreditCard as CreditCardIcon,
  FileCopy as FileCopyIcon,
  QrCode as QrCodeIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CSVLink } from 'react-csv';
import { PiggyBank } from 'lucide-react';

interface Transaction {
  _id: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  reference: string;
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

interface CorporateAccount {
  balance: number;
  totalCredited: number;
  totalDebited: number;
  pendingTransactions: number;
  lastTransaction: string;
}

export default function CorporateAccountPage() {
  const theme = useTheme();
  const router = useRouter();

  // States
  const [activeTab, setActiveTab] = useState(0);
  const [account, setAccount] = useState<CorporateAccount | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // Add Funds Dialog States
  const [addFundsDialog, setAddFundsDialog] = useState(false);
  const [amount, setAmount] = useState<number>(0);
  const [description, setDescription] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [reference, setReference] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  
  // Withdraw Funds Dialog States
  const [withdrawDialog, setWithdrawDialog] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<number>(0);
  const [withdrawReason, setWithdrawReason] = useState('');
  
  // Filters
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'year' | 'all'>('month');
  const [transactionType, setTransactionType] = useState<'all' | 'credit' | 'debit'>('all');

  useEffect(() => {
    fetchAccountData();
    fetchTransactions();
  }, [dateRange, transactionType]);

  const fetchAccountData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/account`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch account data');
      }

      setAccount(result.data);
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.message || 'Failed to fetch account data',
        severity: 'error',
      });
    }
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const params = new URLSearchParams();
      if (dateRange !== 'all') {
        params.append('range', dateRange);
      }
      if (transactionType !== 'all') {
        params.append('type', transactionType);
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/transactions?${params.toString()}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch transactions');
      }

      setTransactions(result.data);
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.message || 'Failed to fetch transactions',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddFunds = async () => {
    if (amount <= 0) {
      setSnackbar({
        open: true,
        message: 'Please enter a valid amount',
        severity: 'error',
      });
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const payload = {
        amount,
        description,
        paymentMethod,
        reference: reference || undefined,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/add-funds`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to add funds');
      }

      setSnackbar({
        open: true,
        message: `Successfully added ₹${amount.toLocaleString()} to corporate account`,
        severity: 'success',
      });

      // Reset and close dialog
      setAddFundsDialog(false);
      setAmount(0);
      setDescription('');
      setReference('');
      setActiveStep(0);
      
      // Refresh data
      fetchAccountData();
      fetchTransactions();
      
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.message || 'Failed to add funds',
        severity: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWithdrawFunds = async () => {
    if (withdrawAmount <= 0) {
      setSnackbar({
        open: true,
        message: 'Please enter a valid amount',
        severity: 'error',
      });
      return;
    }

    if (account && withdrawAmount > account.balance) {
      setSnackbar({
        open: true,
        message: 'Insufficient balance',
        severity: 'error',
      });
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const payload = {
        amount: withdrawAmount,
        reason: withdrawReason,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/withdraw`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to withdraw funds');
      }

      setSnackbar({
        open: true,
        message: `Successfully withdrawn ₹${withdrawAmount.toLocaleString()}`,
        severity: 'success',
      });

      // Reset and close dialog
      setWithdrawDialog(false);
      setWithdrawAmount(0);
      setWithdrawReason('');
      
      // Refresh data
      fetchAccountData();
      fetchTransactions();
      
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.message || 'Failed to withdraw funds',
        severity: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const getTransactionIcon = (type: string) => {
    return type === 'credit' ? 
      <TrendingUpIcon sx={{ color: 'success.main' }} /> : 
      <TrendingDownIcon sx={{ color: 'error.main' }} />;
  };

  const steps = ['Enter Amount', 'Payment Details', 'Confirm'];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton onClick={() => router.back()} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
            <ArrowBackIcon />
          </IconButton>
          <Box>
            <Typography variant="h4" fontWeight="600">Corporate Account</Typography>
            <Typography variant="body1" color="text.secondary">
              Manage company funds and disbursements
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={() => {/* Handle export */}}
          >
            Export Statement
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddFundsDialog(true)}
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            }}
          >
            Add Funds
          </Button>
        </Box>
      </Box>

      {/* Account Balance Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <Card sx={{ borderRadius: 3, background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)` }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Available Balance</Typography>
                <WalletIcon sx={{ color: theme.palette.primary.main }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                {account ? formatCurrency(account.balance) : '₹0'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => setAddFundsDialog(true)}
                  startIcon={<AddIcon />}
                >
                  Add
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  onClick={() => setWithdrawDialog(true)}
                  startIcon={<PaymentIcon />}
                  disabled={!account || account.balance === 0}
                >
                  Withdraw
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Total Credited</Typography>
                <TrendingUpIcon sx={{ color: 'success.main' }} />
              </Box>
              <Typography variant="h5" fontWeight="bold">
                {account ? formatCurrency(account.totalCredited) : '₹0'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Lifetime deposits
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Total Debited</Typography>
                <TrendingDownIcon sx={{ color: 'error.main' }} />
              </Box>
              <Typography variant="h5" fontWeight="bold">
                {account ? formatCurrency(account.totalDebited) : '₹0'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total disbursed
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Pending Transactions</Typography>
                <ReceiptIcon sx={{ color: 'warning.main' }} />
              </Box>
              <Typography variant="h5" fontWeight="bold">
                {account?.pendingTransactions || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Awaiting confirmation
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Transactions Section */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
            <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
              <Tab label="All Transactions" />
              <Tab label="Credits" />
              <Tab label="Debits" />
            </Tabs>
          </Box>

          {/* Filters */}
          <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Date Range</InputLabel>
              <Select
                value={dateRange}
                label="Date Range"
                onChange={(e) => setDateRange(e.target.value as any)}
              >
                <MenuItem value="week">Last 7 days</MenuItem>
                <MenuItem value="month">Last 30 days</MenuItem>
                <MenuItem value="year">Last 12 months</MenuItem>
                <MenuItem value="all">All Time</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Transaction Type</InputLabel>
              <Select
                value={transactionType}
                label="Transaction Type"
                onChange={(e) => setTransactionType(e.target.value as any)}
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="credit">Credits Only</MenuItem>
                <MenuItem value="debit">Debits Only</MenuItem>
              </Select>
            </FormControl>

            <Box sx={{ flex: 1 }} />
            
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => {/* Handle export */}}
            >
              Export
            </Button>
          </Box>

          {/* Transactions Table */}
          {loading ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <CircularProgress />
            </Box>
          ) : transactions.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <ReceiptIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">No transactions found</Typography>
              <Typography variant="body2" color="text.secondary">
                Start by adding funds to your corporate account
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setAddFundsDialog(true)}
                sx={{ mt: 2 }}
              >
                Add Funds
              </Button>
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Reference</TableCell>
                    <TableCell>Payment Method</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction._id} hover>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(transaction.createdAt).toLocaleDateString('en-IN')}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(transaction.createdAt).toLocaleTimeString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {getTransactionIcon(transaction.type)}
                          <Typography variant="body2">
                            {transaction.description}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                          {transaction.reference || '—'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={transaction.paymentMethod.replace('_', ' ').toUpperCase()}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          variant="body2"
                          fontWeight="bold"
                          color={transaction.type === 'credit' ? 'success.main' : 'error.main'}
                        >
                          {transaction.type === 'credit' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={transaction.status.toUpperCase()}
                          size="small"
                          color={getStatusColor(transaction.status)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Add Funds Dialog */}
      <Dialog
        open={addFundsDialog}
        onClose={() => setAddFundsDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WalletIcon color="primary" />
            <Typography variant="h6">Add Funds to Corporate Account</Typography>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {activeStep === 0 && (
            <Box sx={{ py: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Enter Amount
              </Typography>
              <TextField
                fullWidth
                type="number"
                label="Amount (₹)"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
                helperText="Minimum amount: ₹100"
                autoFocus
              />
              <FormHelperText sx={{ mt: 2 }}>
                This amount will be added to your corporate account and can be used for employee disbursements
              </FormHelperText>
            </Box>
          )}

          {activeStep === 1 && (
            <Box sx={{ py: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Payment Details
              </Typography>
              <Grid container spacing={2}>
                <Grid size={12}>
                  <FormControl fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select
                      value={paymentMethod}
                      label="Payment Method"
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <MenuItem value="bank_transfer">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PiggyBank /> Bank Transfer
                        </Box>
                      </MenuItem>
                      <MenuItem value="credit_card">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CreditCardIcon /> Credit Card
                        </Box>
                      </MenuItem>
                      <MenuItem value="upi">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <QrCodeIcon /> UPI
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    multiline
                    rows={2}
                    placeholder="E.g., Monthly budget allocation, Project funding"
                  />
                </Grid>
              </Grid>
            </Box>
          )}

          {activeStep === 2 && (
            <Box sx={{ py: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Confirm Transaction
              </Typography>
              <Paper variant="outlined" sx={{ p: 3, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Typography variant="body2" color="text.secondary">Amount</Typography>
                    <Typography variant="h5" fontWeight="bold">
                      {formatCurrency(amount)}
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography variant="body2" color="text.secondary">Payment Method</Typography>
                    <Typography variant="body1">
                      {paymentMethod.replace('_', ' ').toUpperCase()}
                    </Typography>
                  </Grid>
                  <Grid size={12}>
                    <Typography variant="body2" color="text.secondary">Description</Typography>
                    <Typography variant="body1">{description || '—'}</Typography>
                  </Grid>
                  {reference && (
                    <Grid size={12}>
                      <Typography variant="body2" color="text.secondary">Reference</Typography>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {reference}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Paper>
              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  By confirming, you authorize the addition of {formatCurrency(amount)} to your corporate account.
                  This transaction will be recorded in your account statement.
                </Typography>
              </Alert>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setAddFundsDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Box sx={{ flex: 1 }} />
          <Button
            onClick={() => setActiveStep((prev) => prev - 1)}
            disabled={activeStep === 0}
            variant="outlined"
          >
            Back
          </Button>
          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleAddFunds}
              disabled={submitting || amount <= 0}
              startIcon={submitting ? <CircularProgress size={20} /> : <CheckCircleIcon />}
            >
              {submitting ? 'Processing...' : 'Confirm & Add Funds'}
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={() => setActiveStep((prev) => prev + 1)}
              disabled={activeStep === 0 && amount <= 0}
            >
              Next
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Withdraw Funds Dialog */}
      <Dialog
        open={withdrawDialog}
        onClose={() => setWithdrawDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PaymentIcon color="error" />
            <Typography variant="h6">Withdraw Funds</Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Alert severity="warning" sx={{ mb: 3 }}>
            <Typography variant="body2">
              Withdrawals will be processed to the registered bank account within 2-3 business days.
            </Typography>
          </Alert>

          <TextField
            fullWidth
            type="number"
            label="Withdrawal Amount (₹)"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(parseFloat(e.target.value) || 0)}
            InputProps={{
              startAdornment: <InputAdornment position="start">₹</InputAdornment>,
            }}
            helperText={`Available balance: ${account ? formatCurrency(account.balance) : '₹0'}`}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Reason for Withdrawal"
            value={withdrawReason}
            onChange={(e) => setWithdrawReason(e.target.value)}
            multiline
            rows={2}
            placeholder="E.g., Transfer to operating account, Refund"
          />
        </DialogContent>

        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setWithdrawDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleWithdrawFunds}
            // disabled={submitting || withdrawAmount <= 0 || (account && withdrawAmount > account.balance)}
            startIcon={submitting ? <CircularProgress size={20} /> : <PaymentIcon />}
          >
            {submitting ? 'Processing...' : 'Confirm Withdrawal'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity as any} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}