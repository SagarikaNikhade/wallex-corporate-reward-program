'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  LinearProgress,
  Chip,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
  alpha,
  useTheme,
} from '@mui/material';
import {
  AccountBalanceWallet as WalletIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Add as AddIcon,
  History as HistoryIcon,
  Star as StarIcon,
  Info as InfoIcon,
  Payment as PaymentIcon,
  People as PeopleIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface CorporateAccount {
  balance: number;
  totalCredited: number;
  totalDebited: number;
  totalPointsAllocated: number;
  totalPointsRedeemed: number;
  lastTransaction: string;
  stats: {
    exchangeRate: number;
    minPointsAllocation: number;
    maxPointsAllocation: number;
    pointsExpiryDays: number;
    totalPointsAllocated: number;
    totalPointsRedeemed: number;
    availablePointsToAllocate: number;
  };
  recentTransactions: Array<{
    _id: string;
    amount: number;
    points?: number;
    type: string;
    category: string;
    description: string;
    status: string;
    createdAt: string;
  }>;
}

export default function WalletOverviewPage() {
  const theme = useTheme();
  const router = useRouter();
  const [account, setAccount] = useState<CorporateAccount | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAccountData();
  }, []);

  const fetchAccountData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/account`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      setAccount(result.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  const exchangeRate = account?.stats?.exchangeRate || 10;
  const pointsBalance = account?.stats?.availablePointsToAllocate || 0;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="700" gutterBottom>
          Corporate Wallet
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage funds and allocate points to employees
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
            <Card sx={{ borderRadius: 4, background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)` }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">Available Balance</Typography>
                  <WalletIcon sx={{ color: theme.palette.primary.main, fontSize: 32 }} />
                </Box>
                <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                  {formatCurrency(account?.balance || 0)}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => router.push('/dashboard/corporate/wallet/add-funds')}
                  >
                    Add Funds
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<HistoryIcon />}
                    onClick={() => router.push('/dashboard/corporate/wallet/transactions')}
                  >
                    History
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
            <Card sx={{ borderRadius: 4 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">Points Available</Typography>
                  <StarIcon sx={{ color: '#f59e0b', fontSize: 32 }} />
                </Box>
                <Typography variant="h3" fontWeight="bold" sx={{ color: '#f59e0b', mb: 1 }}>
                  {pointsBalance.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  @ {exchangeRate} points = ₹1
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<PeopleIcon />}
                    onClick={() => router.push('/dashboard/corporate/wallet/allocate-points')}
                    sx={{ bgcolor: '#f59e0b', '&:hover': { bgcolor: '#d97706' } }}
                  >
                    Allocate Points
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Added
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" color="success.main">
                    {formatCurrency(account?.totalCredited || 0)}
                  </Typography>
                </Grid>
                <Grid size={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Withdrawn
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" color="error.main">
                    {formatCurrency(account?.totalDebited || 0)}
                  </Typography>
                </Grid>
                <Grid size={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Points Allocated
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: '#f59e0b' }}>
                    {account?.totalPointsAllocated?.toLocaleString() || 0}
                  </Typography>
                </Grid>
                <Grid size={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Points Redeemed
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: '#10b981' }}>
                    {account?.totalPointsRedeemed?.toLocaleString() || 0}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Exchange Rate Info */}
      <Card sx={{ mb: 4, borderRadius: 3, bgcolor: alpha('#f59e0b', 0.05) }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <InfoIcon sx={{ color: '#f59e0b' }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle2" fontWeight="600">
                Current Exchange Rate: {exchangeRate} points = ₹1
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This rate determines how many points employees receive when you allocate points from your wallet.
                ₹1 in wallet = {exchangeRate} points to allocate.
              </Typography>
            </Box>
            <Button
              size="small"
              variant="outlined"
              onClick={() => router.push('/dashboard/corporate/wallet/settings')}
            >
              Change Rate
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Typography variant="h6" fontWeight="600" sx={{ mb: 2 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() => router.push('/dashboard/corporate/wallet/add-funds')}
            sx={{ py: 2, borderRadius: 3 }}
          >
            Add Funds
          </Button>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<StarIcon />}
            onClick={() => router.push('/dashboard/corporate/wallet/allocate-points')}
            sx={{ py: 2, borderRadius: 3 }}
          >
            Allocate Points
          </Button>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<HistoryIcon />}
            onClick={() => router.push('/dashboard/corporate/wallet/transactions')}
            sx={{ py: 2, borderRadius: 3 }}
          >
            View Transactions
          </Button>
        </Grid>
      </Grid>

      {/* Recent Transactions */}
      <Typography variant="h6" fontWeight="600" sx={{ mb: 2 }}>
        Recent Transactions
      </Typography>
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          {account?.recentTransactions?.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <PaymentIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
              <Typography color="text.secondary">No recent transactions</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => router.push('/dashboard/corporate/wallet/add-funds')}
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
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {account?.recentTransactions?.slice(0, 5).map((tx) => (
                    <TableRow key={tx._id} hover>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {tx.category === 'points' ? (
                            <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />
                          ) : tx.type === 'credit' ? (
                            <TrendingUpIcon sx={{ fontSize: 16, color: 'success.main' }} />
                          ) : (
                            <TrendingDownIcon sx={{ fontSize: 16, color: 'error.main' }} />
                          )}
                          <Typography variant="body2">{tx.description}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        {tx.category === 'points' ? (
                          <Typography variant="body2" sx={{ color: '#f59e0b' }}>
                            +{tx.points?.toLocaleString()} pts
                          </Typography>
                        ) : (
                          <Typography
                            variant="body2"
                            color={tx.type === 'credit' ? 'success.main' : 'error.main'}
                          >
                            {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={tx.status}
                          size="small"
                          color={tx.status === 'completed' ? 'success' : 'warning'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          
          {account?.recentTransactions && account?.recentTransactions?.length > 0 && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Button
                endIcon={<ArrowForwardIcon />}
                onClick={() => router.push('/dashboard/corporate/wallet/transactions')}
              >
                View All Transactions
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}