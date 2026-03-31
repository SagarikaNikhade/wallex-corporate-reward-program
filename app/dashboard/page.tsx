// app/dashboard/page.tsx
'use client';

import { Container, Grid, Box, CircularProgress, Typography } from '@mui/material';
import LeftSideSection from './components/LeftSideSection';
import MiddleSection from './components/MiddleSection';
import RightSection from './components/RightSection';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const userType = searchParams.get('type');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Corporate Dashboard (will be implemented later)
  if (userType === 'corporate') {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4">Corporate Dashboard</Typography>
        <Typography variant="body1">Coming soon...</Typography>
      </Box>
    );
  }

  // Employee Dashboard
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        overflow: 'hidden',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          height: '100vh',
          py: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Grid
          container
          spacing={2}
          sx={{
            height: '100%',
            flexWrap: 'nowrap',
          }}
        >
          {/* Left Section - Profile & Stats */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ height: '100%', overflowY: 'auto', pr: 1 }}>
              <LeftSideSection />
            </Box>
          </Grid>

          {/* Middle Section - Recognition Feed */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <MiddleSection />
            </Box>
          </Grid>

          {/* Right Section - Quick Actions & Leaderboard */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ height: '100%', overflowY: 'auto', pr: 1 }}>
              <RightSection />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}