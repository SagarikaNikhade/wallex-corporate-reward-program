'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Button,
  Chip,
  Stack,
  alpha,
  Divider,
  Badge,
  Tooltip,
  LinearProgress,
  AvatarGroup,
  CircularProgress,
} from '@mui/material';
import {
  Star,
  Celebration,
  CardGiftcard,
  ExpandMore,
  EmojiEvents,
  TrendingUp,
  People,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useRecognition } from '@/app/hooks/useRecognition';

export default function RightSection() {
  const theme = useTheme();
  const [stats, setStats] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [recent, setRecent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userPoints, setUserPoints] = useState<any>(null);
  
  const { getStats, getLeaderboard, getUserPoints, fetchRecognitions } = useRecognition();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, leaderboardData, pointsData, recognitionsData] = await Promise.all([
        getStats(),
        getLeaderboard('points', 5),
        getUserPoints(),
        fetchRecognitions({ limit: 5 }),
      ]);
      setStats(statsData);
      setLeaderboard(leaderboardData);
      setUserPoints(pointsData);
      setRecent(recognitionsData.data?.slice(0, 5) || []);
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

  return (
    <Box sx={{ p: 3 }}>
      {/* Points Card */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          border: '1px solid',
          borderColor: alpha(theme.palette.primary.main, 0.2),
        }}
      >
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Your Points Balance
        </Typography>
        <Typography variant="h3" fontWeight="700" color="primary.main" sx={{ mb: 1 }}>
          {userPoints?.availablePoints?.toLocaleString() || 0}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Total earned: {userPoints?.totalPoints?.toLocaleString() || 0} pts
        </Typography>
        <LinearProgress
          variant="determinate"
          value={((userPoints?.availablePoints || 0) / (userPoints?.totalPoints || 1)) * 100}
          sx={{ mt: 2, height: 8, borderRadius: 4, bgcolor: alpha(theme.palette.primary.main, 0.1) }}
        />
      </Paper>

      {/* Quick Actions */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Typography variant="subtitle2" fontWeight="600" sx={{ mb: 2, color: 'text.secondary' }}>
          QUICK ACTIONS
        </Typography>
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button
            variant="contained"
            startIcon={<Star />}
            size="small"
            sx={{ flex: 1, py: 1, borderRadius: 2, background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)` }}
          >
            Recognize
          </Button>
          <Button
            variant="outlined"
            startIcon={<Celebration />}
            size="small"
            sx={{ flex: 1, py: 1, borderRadius: 2, borderColor: alpha('#10b981', 0.5), color: '#10b981' }}
          >
            Greet
          </Button>
          <Button
            variant="outlined"
            startIcon={<CardGiftcard />}
            size="small"
            sx={{ flex: 1, py: 1, borderRadius: 2 }}
          >
            Gift
          </Button>
        </Stack>
      </Paper>

      {/* Recent Recognitions */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle2" fontWeight="600" color="text.secondary">
            RECENT RECOGNITIONS
          </Typography>
          <Button size="small" endIcon={<ExpandMore />}>
            View All
          </Button>
        </Box>

        <Stack spacing={2}>
          {recent.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
              No recent recognitions
            </Typography>
          ) : (
            recent.map((item, index) => (
              <Box
                key={item._id}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.02),
                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.05) },
                }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                  {item.senderAvatar || item.senderName?.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2">
                    <strong>{item.senderName}</strong> recognized{' '}
                    <strong>{item.recipientName}</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(item.createdAt).toLocaleDateString()} • {item.points} pts
                  </Typography>
                </Box>
                <Star sx={{ fontSize: 16, color: '#f59e0b' }} />
              </Box>
            ))
          )}
        </Stack>
      </Paper>

      {/* Leaderboard */}
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <EmojiEvents sx={{ color: '#f59e0b' }} />
          <Typography variant="subtitle2" fontWeight="600" color="text.secondary">
            TOP RECOGNIZED
          </Typography>
        </Box>

        <Stack spacing={2}>
          {leaderboard.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
              No data yet
            </Typography>
          ) : (
            leaderboard.map((item, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h6" fontWeight="700" sx={{ width: 32, color: index < 3 ? '#f59e0b' : 'text.secondary' }}>
                  #{index + 1}
                </Typography>
                <Avatar sx={{ width: 40, height: 40, bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                  {item.name?.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" fontWeight={500}>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.department} • {item.role}
                  </Typography>
                </Box>
                <Chip
                  label={`${item.points || item.totalRecognitions} ${item.points ? 'pts' : 'recs'}`}
                  size="small"
                  sx={{ bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}
                />
              </Box>
            ))
          )}
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <People fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              {stats?.total || 0} total recognitions
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TrendingUp fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              {stats?.weekly || 0} this week
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}