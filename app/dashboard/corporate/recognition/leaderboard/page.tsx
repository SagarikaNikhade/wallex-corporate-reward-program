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
  Avatar,
  Chip,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Grid,
  alpha,
} from '@mui/material';
import {
  EmojiEvents as TrophyIcon,
  Star as StarIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useRecognition } from '@/app/hooks/useRecognition';

export default function RecognitionLeaderboardPage() {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { getLeaderboard, getStats } = useRecognition();

  useEffect(() => {
    loadData();
  }, [tabValue]);

  const loadData = async () => {
    setLoading(true);
    try {
      const type = tabValue === 0 ? 'points' : 'recognitions';
      const [leaderboardData, statsData] = await Promise.all([
        getLeaderboard(type, 20),
        getStats(),
      ]);
      setLeaderboard(leaderboardData);
      setStats(statsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getRankColor = (index: number) => {
    if (index === 0) return '#ffd700';
    if (index === 1) return '#c0c0c0';
    if (index === 2) return '#cd7f32';
    return 'text.secondary';
  };

  const getMedal = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight="700" gutterBottom>
            Recognition Leaderboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Top performers and most recognized employees
          </Typography>
        </Box>

        {/* Stats Cards */}
        {stats && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ borderRadius: 3, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TrophyIcon sx={{ fontSize: 40, color: '#ffd700' }} />
                    <Box>
                      <Typography variant="h4" fontWeight="700">
                        {stats.total || 0}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total Recognitions
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ borderRadius: 3, bgcolor: alpha(theme.palette.secondary.main, 0.05) }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <StarIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                    <Box>
                      <Typography variant="h4" fontWeight="700">
                        {stats.monthly || 0}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        This Month
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ borderRadius: 3, bgcolor: alpha('#10b981', 0.05) }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TrendingIcon sx={{ fontSize: 40, color: '#10b981' }} />
                    <Box>
                      <Typography variant="h4" fontWeight="700">
                        {stats.weekly || 0}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        This Week
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Tabs */}
        <Paper sx={{ mb: 3, borderRadius: 3 }}>
          <Tabs
            value={tabValue}
            onChange={(_, v) => setTabValue(v)}
            sx={{ px: 2, pt: 1 }}
          >
            <Tab label="Top Points Earners" icon={<StarIcon />} iconPosition="start" />
            <Tab label="Most Recognized" icon={<TrophyIcon />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Leaderboard Table */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : leaderboard.length === 0 ? (
          <Paper sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
            <Typography variant="h6" color="text.secondary">
              No data available yet
            </Typography>
          </Paper>
        ) : (
          <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
            <Table>
              <TableHead sx={{ bgcolor: 'action.hover' }}>
                <TableRow>
                  <TableCell align="center">Rank</TableCell>
                  <TableCell>Employee</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell align="right">
                    {tabValue === 0 ? 'Total Points' : 'Recognitions Received'}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {leaderboard.map((item, index) => (
                  <TableRow key={index} hover>
                    <TableCell align="center">
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{ color: getRankColor(index) }}
                      >
                        {getMedal(index)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                          {item.name?.charAt(0)}
                        </Avatar>
                        <Typography fontWeight={500}>{item.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{item.department || '—'}</TableCell>
                    <TableCell>{item.role || '—'}</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={tabValue === 0 ? `${item.points?.toLocaleString()} pts` : `${item.totalRecognitions} recognitions`}
                        sx={{
                          bgcolor: alpha(getRankColor(index), 0.1),
                          color: getRankColor(index),
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </Box>
  );
}