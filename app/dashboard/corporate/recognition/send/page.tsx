'use client';

import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';
import SendRecognitionModal from '@/components/SendRecognitionModal';

export default function SendRecognitionPage() {
  const router = useRouter();

  const handleClose = () => {
    router.push('/dashboard/corporate/recognition/feed');
  };

  const handleSuccess = () => {
    router.push('/dashboard/corporate/recognition/feed');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
          <SendRecognitionModal
            open={true}
            onClose={handleClose}
            onSuccess={handleSuccess}
          />
        </Paper>
      </Container>
    </Box>
  );
}