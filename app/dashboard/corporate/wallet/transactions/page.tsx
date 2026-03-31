// app/dashboard/corporate/wallet/transactions/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Button,
  CircularProgress,
  Alert,
  Pagination,
  Stack,
  Tab,
  Tabs,
  useTheme,
  alpha,
  Grid,
} from '@mui/material';
import {
  Search as SearchIcon,
  Download as DownloadIcon,
  FilterList as FilterIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Star as StarIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { CSVLink } from 'react-csv';

interface Transaction {
  _id: string;
  amount: number;
  points?: number;
  type: 'credit' | 'debit' | 'points_allocation' | 'points_redeemed';
  category: 'funds' | 'points';
  description: string;
  reference?: string;
  paymentMethod?: string;
  status: 'pending' | 'completed' | 'failed';
  exchangeRate?: number;
  recipientEmployeeName?: string;
  createdAt: string;
}

export default function TransactionsPage() {
  const theme = useTheme();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | 'funds' | 'points'>('all');
  const [type, setType] = useState<'all' | 'credit' | 'debit' | 'points_allocation' | 'points_redeemed'>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [exportData, setExportData] = useState<any[]>([]);

  useEffect(() => {
    fetchTransactions();
  }, [page, category, type]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', '20');
      if (category !== 'all') params.append('category', category);
      if (type !== 'all') params.append('type', type);

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/transactions?${params.toString()}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      setTransactions(result.data);
      setTotalPages(result.pagination?.totalPages || 1);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const exportable = transactions.map(tx => ({
      'Date': new Date(tx.createdAt).toLocaleString(),
      'Description': tx.description,
      'Type': tx.category === 'points' ? 'Points' : 'Funds',
      'Transaction Type': tx.type,
      'Amount': tx.category === 'points' ? `${tx.points} points` : `₹${tx.amount}`,
      'Status': tx.status,
      'Reference': tx.reference || '-',
      'Recipient': tx.recipientEmployeeName || '-',
    }));
    setExportData(exportable);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const filteredTransactions = transactions.filter(tx =>
    tx.description.toLowerCase().includes(search.toLowerCase()) ||
    tx.recipientEmployeeName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="700" gutterBottom>
          Transaction History
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and export all wallet and points transactions
        </Typography>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search by description or employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                endAdornment: search && (
                  <IconButton size="small" onClick={() => setSearch('')}>
                    <ClearIcon />
                  </IconButton>
                ),
              }}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value as any)}>
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="funds">Funds</MenuItem>
                <MenuItem value="points">Points</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Transaction Type</InputLabel>
              <Select value={type} label="Transaction Type" onChange={(e) => setType(e.target.value as any)}>
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="credit">Credit (Funds Added)</MenuItem>
                <MenuItem value="debit">Debit (Funds Withdrawn)</MenuItem>
                <MenuItem value="points_allocation">Points Allocation</MenuItem>
                <MenuItem value="points_redeemed">Points Redeemed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={handleExport}
            >
              Export to CSV
            </Button>
            {exportData.length > 0 && (
              <CSVLink
                data={exportData}
                filename={`transactions_${new Date().toISOString().split('T')[0]}.csv`}
                style={{ display: 'none' }}
                id="export-link"
              />
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Transactions Table */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : filteredTransactions.length === 0 ? (
        <Paper sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
          <Typography color="text.secondary">No transactions found</Typography>
        </Paper>
      ) : (
        <>
          <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
            <Table>
              <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                <TableRow>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Recipient</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx._id} hover>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(tx.createdAt).toLocaleTimeString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {tx.category === 'points' ? (
                          <StarIcon sx={{ fontSize: 18, color: '#f59e0b' }} />
                        ) : tx.type === 'credit' ? (
                          <TrendingUpIcon sx={{ fontSize: 18, color: 'success.main' }} />
                        ) : (
                          <TrendingDownIcon sx={{ fontSize: 18, color: 'error.main' }} />
                        )}
                        <Box>
                          <Typography variant="body2">{tx.description}</Typography>
                          {tx.exchangeRate && (
                            <Typography variant="caption" color="text.secondary">
                              Rate: {tx.exchangeRate} pts/₹
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={tx.category === 'points' ? 'Points' : 'Funds'}
                        size="small"
                        color={tx.category === 'points' ? 'warning' : 'primary'}
                        variant="outlined"
                      />
                      {tx.type === 'points_allocation' && (
                        <Chip label="Allocation" size="small" sx={{ ml: 1 }} />
                      )}
                      {tx.type === 'points_redeemed' && (
                        <Chip label="Redeemed" size="small" sx={{ ml: 1, bgcolor: '#10b981' }} />
                      )}
                    </TableCell>
                    <TableCell>
                      {tx.recipientEmployeeName || '—'}
                    </TableCell>
                    <TableCell align="right">
                      {tx.category === 'points' ? (
                        <Typography variant="body2" fontWeight="bold" sx={{ color: '#f59e0b' }}>
                          +{tx.points?.toLocaleString()} pts
                          {tx.points && tx.exchangeRate && (
                            <Typography variant="caption" display="block" color="text.secondary">
                              (₹{(tx.points / tx.exchangeRate).toFixed(2)})
                            </Typography>
                          )}
                        </Typography>
                      ) : (
                        <Typography
                          variant="body2"
                          fontWeight="bold"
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
                        color={tx.status === 'completed' ? 'success' : tx.status === 'pending' ? 'warning' : 'error'}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, v) => setPage(v)}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}