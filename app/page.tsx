'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { Box, Container } from '@mui/material';
import LoginPage from './login/page';

export default function Home() {
  const { isDark } = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: isDark ? '#0f172a' : '#f8fafc',
        fontFamily: 'sans-serif',
        transition: 'background-color 0.3s ease',
      }}
    >
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <LoginPage/>
      </Container>
    </Box>
  );
}
