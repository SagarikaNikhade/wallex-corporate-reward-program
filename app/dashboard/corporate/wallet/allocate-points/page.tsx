// app/dashboard/corporate/wallet/allocate-points/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Avatar,
  Divider,
  Chip,
  Stack,
  alpha,
  useTheme,
  InputAdornment,
  Autocomplete,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Star as StarIcon,
  People as PeopleIcon,
  Send as SendIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  availablePoints: number;
  totalPoints: number;
}

export default function AllocatePointsPage() {
  const theme = useTheme();
  const router = useRouter();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [points, setPoints] = useState<number>(0);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(10);
  const [balance, setBalance] = useState(0);
  const [availablePoints, setAvailablePoints] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch account data
      const accountRes = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/account`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const accountData = await accountRes.json();
      if (accountData.success) {
        setExchangeRate(accountData.data.stats?.exchangeRate || 10);
        setBalance(accountData.data.balance);
        setAvailablePoints(accountData.data.stats?.availablePointsToAllocate || 0);
      }

      // Fetch employees
      const employeesRes = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const employeesData = await employeesRes.json();
      if (employeesData.success) {
        setEmployees(employeesData.data);
      }
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedEmployee) {
      setError('Please select an employee');
      return;
    }
    if (points <= 0) {
      setError('Please enter valid points');
      return;
    }
    if (points > availablePoints) {
      setError(`Insufficient points. Available: ${availablePoints.toLocaleString()} points`);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate-account/allocate-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          employeeId: selectedEmployee._id,
          employeeName: `${selectedEmployee.firstName} ${selectedEmployee.lastName}`,
          points,
          reason,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard/corporate/wallet');
      }, 2000);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const costInRupees = points / exchangeRate;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          variant="outlined"
          onClick={() => router.back()}
          startIcon={<ArrowBackIcon />}
        >
          Back
        </Button>
        <Box>
          <Typography variant="h4" fontWeight="700">Allocate Points</Typography>
          <Typography variant="body1" color="text.secondary">
            Reward employees with points from your corporate wallet
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Main Form */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Select Employee
            </Typography>
            
            <Autocomplete
              options={employees}
              getOptionLabel={(option) => `${option.firstName} ${option.lastName} - ${option.department}`}
              onChange={(_, newValue) => setSelectedEmployee(newValue)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search employee by name..."
                  variant="outlined"
                />
              )}
              renderOption={(props, option) => (
                <li {...props}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1 }}>
                    <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                      {option.firstName?.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {option.firstName} {option.lastName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {option.department} • {option.role}
                      </Typography>
                    </Box>
                    <Chip
                      label={`${option.availablePoints} pts`}
                      size="small"
                      sx={{ ml: 'auto', bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}
                    />
                  </Box>
                </li>
              )}
              sx={{ mb: 3 }}
            />

            {selectedEmployee && (
              <>
                <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mt: 2 }}>
                  Points to Allocate
                </Typography>
                
                <TextField
                  fullWidth
                  type="number"
                  value={points}
                  onChange={(e) => setPoints(parseInt(e.target.value) || 0)}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">⭐</InputAdornment>,
                  }}
                  helperText={`Min: 10 | Max: ${availablePoints.toLocaleString()} points available`}
                  sx={{ mb: 3 }}
                />

                {points > 0 && (
                  <Card sx={{ mb: 3, bgcolor: alpha('#f59e0b', 0.05), borderRadius: 2 }}>
                    <CardContent>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Allocation Summary
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid size={6}>
                          <Typography variant="caption" color="text.secondary">Points</Typography>
                          <Typography variant="h6" sx={{ color: '#f59e0b' }}>
                            {points.toLocaleString()} pts
                          </Typography>
                        </Grid>
                        <Grid size={6}>
                          <Typography variant="caption" color="text.secondary">Cost</Typography>
                          <Typography variant="h6">
                            ₹{costInRupees.toFixed(2)}
                          </Typography>
                        </Grid>
                        <Grid size={12}>
                          <Divider />
                        </Grid>
                        <Grid size={12}>
                          <Typography variant="caption" color="text.secondary">
                            After allocation, employee will receive {points.toLocaleString()} points
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                )}

                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Reason for Allocation
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="E.g., Performance bonus, Project completion, Recognition for outstanding work"
                  sx={{ mb: 3 }}
                />
              </>
            )}

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Points allocated successfully! Redirecting...
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={!selectedEmployee || points <= 0 || submitting || success}
              startIcon={submitting ? <CircularProgress size={20} /> : <SendIcon />}
              sx={{
                mt: 2,
                py: 1.5,
                background: `linear-gradient(135deg, #f59e0b, #d97706)`,
                '&:hover': { background: `linear-gradient(135deg, #d97706, #b45309)` }
              }}
            >
              {submitting ? 'Allocating...' : 'Allocate Points'}
            </Button>
          </Paper>
        </Grid>

        {/* Info Panel */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={{ p: 3, borderRadius: 3, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <InfoIcon color="info" />
              <Typography variant="h6" fontWeight="600">Wallet Summary</Typography>
            </Box>
            
            <Stack spacing={2}>
              <Box>
                <Typography variant="body2" color="text.secondary">Available Balance</Typography>
                <Typography variant="h5" fontWeight="bold">
                  ₹{balance.toLocaleString()}
                </Typography>
              </Box>
              
              <Divider />
              
              <Box>
                <Typography variant="body2" color="text.secondary">Points Available</Typography>
                <Typography variant="h5" sx={{ color: '#f59e0b' }}>
                  {availablePoints.toLocaleString()} pts
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  @ {exchangeRate} points = ₹1
                </Typography>
              </Box>
              
              <Divider />
              
              <Box>
                <Typography variant="body2" color="text.secondary">Exchange Rate</Typography>
                <Typography variant="body1">
                  {exchangeRate} points = ₹1
                </Typography>
              </Box>
              
              <Divider />
              
              <Alert severity="info" sx={{ mt: 1 }}>
                <Typography variant="body2">
                  Points allocated to employees are deducted from your wallet at the current exchange rate.
                  Employees can redeem these points for rewards.
                </Typography>
              </Alert>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}