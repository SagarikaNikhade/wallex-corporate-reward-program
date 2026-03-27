'use client';

import React from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';
import { useUser } from '@/contexts/UserContext';
import PermissionGate from '@/components/common/PermissionGate';

export default function DashboardPage() {
  const { user, hasPermission } = useUser();

  return (
    <MainLayout title={`Welcome, ${user?.name || 'User'}`}>
      <Box>
        <Grid container spacing={3}>
          {/* Stats that only show based on permissions */}
          
          <PermissionGate module="employees" action="view">
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Typography color="text.secondary" gutterBottom>
                    Total Employees
                  </Typography>
                  <Typography variant="h4">150</Typography>
                </CardContent>
              </Card>
            </Grid>
          </PermissionGate>

          <PermissionGate module="wallet" action="view">
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Typography color="text.secondary" gutterBottom>
                    Wallet Balance
                  </Typography>
                  <Typography variant="h4">₹50,000</Typography>
                </CardContent>
              </Card>
            </Grid>
          </PermissionGate>

          <PermissionGate module="rewards" action="view">
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Typography color="text.secondary" gutterBottom>
                    Rewards Given
                  </Typography>
                  <Typography variant="h4">1,234</Typography>
                </CardContent>
              </Card>
            </Grid>
          </PermissionGate>

          <PermissionGate module="reports" action="view">
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Typography color="text.secondary" gutterBottom>
                    Reports Generated
                  </Typography>
                  <Typography variant="h4">42</Typography>
                </CardContent>
              </Card>
            </Grid>
          </PermissionGate>
        </Grid>
      </Box>
    </MainLayout>
  );
}