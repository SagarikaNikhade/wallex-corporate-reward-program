'use client';

import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  Container,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  People,
  Business,
  EmojiEvents,
  ContactSupport,
} from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '@/contexts/ThemeContext';

const navigation = [
  { name: 'Home', href: '/', icon: <Dashboard /> },
//   { name: 'Features', href: '/features', icon: <EmojiEvents /> },
//   { name: 'For Companies', href: '/for-companies', icon: <Business /> },
//   { name: 'For Employees', href: '/for-employees', icon: <People /> },
//   { name: 'Contact', href: '/contact', icon: <ContactSupport /> },
];

export default function GlobalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { isDark } = useTheme();
  const isMobile = useMediaQuery('(max-width:900px)');

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 280, pt: 2 }}>
      <Box sx={{ px: 2, py: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar
          sx={{
            bgcolor: 'primary.main',
            width: 40,
            height: 40,
          }}
        >
          <EmojiEvents />
        </Avatar>
        <Typography variant="h6" fontWeight={600}>
          Wallex RewardPro
        </Typography>
      </Box>
      <Divider />
      {/* <List sx={{ pt: 2 }}>
        {navigation.map((item) => (
          <ListItem
            key={item.name}
            component={Link}
            href={item.href}
            onClick={handleDrawerToggle}
            sx={{
              py: 1.5,
              px: 3,
              color: pathname === item.href ? 'primary.main' : 'text.primary',
              backgroundColor: pathname === item.href 
                ? isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.04)'
                : 'transparent',
              borderLeft: pathname === item.href ? 4 : 0,
              borderColor: 'primary.main',
              '&:hover': {
                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ color: pathname === item.href ? 'primary.main' : 'text.secondary' }}>
                {item.icon}
              </Box>
              <ListItemText 
                primary={item.name} 
                primaryTypographyProps={{
                  fontWeight: pathname === item.href ? 600 : 400,
                }}
              />
            </Box>
          </ListItem>
        ))}
      </List> */}
      <Box sx={{ position: 'absolute', bottom: 16, left: 0, right: 0, px: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <ThemeToggle />
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="sticky" 
        color="default" 
        elevation={0}
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          backgroundColor: isDark ? '#1e293b' : '#ffffff',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {isMobile && (
                <IconButton
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ color: 'text.primary' }}
                >
                  <MenuIcon />
                </IconButton>
              )}
              <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 35,
                    height: 35,
                  }}
                >
                  <EmojiEvents sx={{ fontSize: 20 }} />
                </Avatar>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
                    backgroundClip: 'text',
                    textFillColor: 'transparent',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  Wallex RewardPro
                </Typography>
              </Link>
            </Box>

            {/* Desktop Navigation */}
            {/* {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1, flex: 1, justifyContent: 'center' }}>
                {navigation.map((item) => (
                  <Button
                    key={item.name}
                    component={Link}
                    href={item.href}
                    startIcon={item.icon}
                    sx={{
                      color: pathname === item.href ? 'primary.main' : 'text.secondary',
                      fontWeight: pathname === item.href ? 600 : 400,
                      '&:hover': {
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                      },
                    }}
                  >
                    {item.name}
                  </Button>
                ))}
              </Box>
            )} */}

            {/* Right side actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {!isMobile && <ThemeToggle />}
              {/* <Button
                component={Link}
                href="/login"
                variant="outlined"
                size="small"
                sx={{ borderRadius: 6 }}
              >
                Sign In
              </Button> */}
              
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 280,
            backgroundColor: isDark ? '#1e293b' : '#ffffff',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}