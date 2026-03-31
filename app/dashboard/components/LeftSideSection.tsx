'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Button,
  IconButton,
  Grid,
  LinearProgress,
  Chip,
  Stack,
  alpha,
  Divider,
  Badge,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import {
  Star,
  Celebration,
  CardGiftcard,
  Search,
  People,
  Assessment,
  Inventory,
  RequestPage,
  Groups,
  Add,
  ArrowForward,
  EmojiEvents,
  MilitaryTech,
  WorkspacePremium,
  LocalOffer,
  Token,
  TrendingUp,
  CalendarToday,
  Badge as BadgeIcon,
  BusinessCenter,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useRecognition } from '@/app/hooks/useRecognition';

export default function LeftSideSection() {
  const theme = useTheme();
  const [user, setUser] = useState<any>(null);
  const [points, setPoints] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const { getUserPoints, getStats } = useRecognition();

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [pointsData, statsData] = await Promise.all([
        getUserPoints(),
        getStats(),
      ]);
      setPoints(pointsData);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Calculate tier progress
  const totalPoints = points?.totalPoints || 0;
  const nextTierPoints = totalPoints < 1000 ? 1000 : totalPoints < 5000 ? 5000 : totalPoints < 10000 ? 10000 : 20000;
  const progressPercent = (totalPoints / nextTierPoints) * 100;
  const currentTier = totalPoints < 1000 ? 'Bronze' : totalPoints < 5000 ? 'Silver' : totalPoints < 10000 ? 'Gold' : 'Platinum';
  const tierColor = currentTier === 'Bronze' ? '#cd7f32' : currentTier === 'Silver' ? '#c0c0c0' : currentTier === 'Gold' ? '#ffd700' : '#e5e4e2';

  return (
    <Box sx={{ p: 3 }}>
      {/* User Profile Card */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
          border: '1px solid',
          borderColor: alpha(theme.palette.primary.main, 0.1),
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, position: 'relative', zIndex: 1 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Tooltip title="Verified Employee">
                <Avatar sx={{ width: 24, height: 24, bgcolor: 'success.main', border: '2px solid white' }}>
                  <WorkspacePremium sx={{ fontSize: 14 }} />
                </Avatar>
              </Tooltip>
            }
          >
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: alpha(theme.palette.primary.main, 0.2),
                color: 'primary.main',
                border: '3px solid',
                borderColor: 'primary.main',
                boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.3)}`,
              }}
            >
              <Typography variant="h3" fontWeight="600">
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </Typography>
            </Avatar>
          </Badge>

          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight="700" gutterBottom>
              {user?.firstName} {user?.lastName}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <BusinessCenter sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {user?.role} • {user?.department}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Employee ID: {user?.employeeId || 'N/A'}
            </Typography>
          </Box>

          <IconButton sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
            <ArrowForward fontSize="small" />
          </IconButton>
        </Box>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 4 }}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.primary.main, 0.08), borderRadius: 3 }}>
              <Avatar sx={{ mx: 'auto', mb: 1, width: 40, height: 40, bgcolor: alpha(theme.palette.primary.main, 0.2), color: 'primary.main' }}>
                <LocalOffer fontSize="small" />
              </Avatar>
              <Typography variant="h6" fontWeight="700" color="primary.main">
                {stats?.total || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Recognitions
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.secondary.main, 0.08), borderRadius: 3 }}>
              <Avatar sx={{ mx: 'auto', mb: 1, width: 40, height: 40, bgcolor: alpha(theme.palette.secondary.main, 0.2), color: 'secondary.main' }}>
                <CardGiftcard fontSize="small" />
              </Avatar>
              <Typography variant="h6" fontWeight="700" color="secondary.main">
                {stats?.monthly || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This Month
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha('#f59e0b', 0.08), borderRadius: 3 }}>
              <Avatar sx={{ mx: 'auto', mb: 1, width: 40, height: 40, bgcolor: alpha('#f59e0b', 0.2), color: '#f59e0b' }}>
                <Token fontSize="small" />
              </Avatar>
              <Typography variant="h6" fontWeight="700" sx={{ color: '#f59e0b' }}>
                {points?.availablePoints?.toLocaleString() || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Points
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" fontWeight="600">
              {currentTier} Tier Progress
            </Typography>
            <Chip
              label={currentTier}
              size="small"
              sx={{ bgcolor: alpha(tierColor, 0.2), color: tierColor, fontWeight: 600 }}
            />
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              '& .MuiLinearProgress-bar': {
                bgcolor: tierColor,
                borderRadius: 4,
              },
            }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {totalPoints} points
            </Typography>
            <Typography variant="caption" color="primary.main" fontWeight="600">
              {nextTierPoints} to {currentTier === 'Bronze' ? 'Silver' : currentTier === 'Silver' ? 'Gold' : 'Platinum'}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Quick Stats */}
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle2" fontWeight="600" sx={{ mb: 2, color: 'text.secondary' }}>
          QUICK STATS
        </Typography>
        
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmojiEvents fontSize="small" color="action" />
              <Typography variant="body2">Total Recognitions</Typography>
            </Box>
            <Typography variant="h6" fontWeight="700">{stats?.total || 0}</Typography>
          </Box>
          
          <Divider />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TrendingUp fontSize="small" color="action" />
              <Typography variant="body2">This Week</Typography>
            </Box>
            <Typography variant="h6" fontWeight="700">{stats?.weekly || 0}</Typography>
          </Box>
          
          <Divider />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarToday fontSize="small" color="action" />
              <Typography variant="body2">This Month</Typography>
            </Box>
            <Typography variant="h6" fontWeight="700">{stats?.monthly || 0}</Typography>
          </Box>
          
          <Divider />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MilitaryTech fontSize="small" color="action" />
              <Typography variant="body2">Badges Earned</Typography>
            </Box>
            <Typography variant="h6" fontWeight="700">12</Typography>
          </Box>
        </Stack>
        
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Assessment />}
          sx={{ mt: 3, borderRadius: 2 }}
        >
          View Full Report
        </Button>
      </Paper>
    </Box>
  );
}