'use client';

import React, { useState, useEffect } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Box,
    Avatar,
    Menu,
    MenuItem,
    Chip, 
    useTheme,
    alpha,
    Tooltip,
    Stack,
} from '@mui/material';
import {
    Notifications as NotificationsIcon,
    Logout,
    Settings,
    Help,
    Person,
    Dashboard,
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import ThemeToggle from '../ThemeToggle';

export default function LogInHeader() {
    const theme = useTheme();
    const router = useRouter();
    const pathname = usePathname();
    const { user, logout } = useUser();

    console.log("user", user)

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [notificationAnchor, setNotificationAnchor] = useState<null | HTMLElement>(null);
    const [greeting, setGreeting] = useState('');
    const [currentTime, setCurrentTime] = useState('');
    const [greetingIcon, setGreetingIcon] = useState('🌅');

    // Get time-based greeting
    useEffect(() => {
        const updateGreeting = () => {
            const now = new Date();
            const hours = now.getHours();
            const timeString = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            setCurrentTime(timeString);

            if (hours < 12) {
                setGreeting('Good Morning');
                setGreetingIcon('🌅');
            } else if (hours < 17) {
                setGreeting('Good Afternoon');
                setGreetingIcon('☀️');
            } else if (hours < 20) {
                setGreeting('Good Evening');
                setGreetingIcon('🌆');
            } else {
                setGreeting('Good Night');
                setGreetingIcon('🌙');
            }
        };

        updateGreeting();
        const interval = setInterval(updateGreeting, 60000); // Update every minute

        return () => clearInterval(interval);
    }, []);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleNotificationOpen = (event: React.MouseEvent<HTMLElement>) => {
        setNotificationAnchor(event.currentTarget);
    };

    const handleNotificationClose = () => {
        setNotificationAnchor(null);
    };

    const handleLogout = () => {
        logout();
        handleMenuClose();
        router.push('/login');
    };

    const handleNavigation = (path: string) => {
        router.push(path);
        handleMenuClose();
    };

    // Get page title based on current route
    const getPageTitle = () => {
        if (pathname?.includes('/dashboard/corporate')) return 'Corporate Dashboard';
        if (pathname?.includes('/dashboard/employee')) return 'Employee Dashboard';
        if (pathname?.includes('/employees')) return 'Employees Management';
        if (pathname?.includes('/rewards')) return 'Rewards Management';
        if (pathname?.includes('/settings')) return 'Settings';
        return 'Dashboard';
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: theme.palette.background.paper,
                color: theme.palette.text.primary,
                borderBottom: `1px solid ${theme.palette.divider}`,
                backdropFilter: 'blur(8px)',
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                {/* Left Section - Greeting */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h4" sx={{ fontSize: '1.5rem' }}>
                            {greetingIcon}
                        </Typography>
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 600,
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    color: 'transparent',
                                }}
                            >
                                {greeting},
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 700,
                                    color: theme.palette.text.primary,
                                }}
                            >
                                {user?.companyName?.split(' ')[0] || user?.contactPerson?.name?.split(' ')[0] || 'User'}!
                            </Typography>
                        </Box>
                    </Box>

                    <Chip
                        label={currentTime}
                        size="small"
                        variant="outlined"
                        sx={{
                            borderColor: theme.palette.divider,
                            color: theme.palette.text.secondary,
                            fontWeight: 500,
                        }}
                    />
                </Box>

                {/* Center Section - Page Title (Optional) */}
                <Typography
                    variant="subtitle1"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        color: theme.palette.text.secondary,
                        fontWeight: 500,
                    }}
                >
                    {getPageTitle()}
                </Typography>

                {/* Right Section - Actions */}
                <Stack direction="row" spacing={1} alignItems="center">
                    {/* Theme Toggle Button */}
                    <ThemeToggle />

                    {/* Notifications */}
                    <Tooltip title="Notifications">
                        <IconButton onClick={handleNotificationOpen} color="inherit">
                            <NotificationsIcon />
                        </IconButton>
                    </Tooltip>

                    {/* User Menu */}
                    <Tooltip title="Account">
                        <IconButton onClick={handleMenuOpen}>
                            <Avatar
                                sx={{
                                    width: 40,
                                    height: 40,
                                    bgcolor: theme.palette.primary.main,
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                }}
                            >
                                {user?.companyName?.charAt(0) || user?.contactPerson?.name?.charAt(0) || 'U'}
                            </Avatar>
                        </IconButton>
                    </Tooltip>
                </Stack>

                {/* User Menu Dropdown */}
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                        sx: {
                            mt: 1,
                            minWidth: 280,
                            borderRadius: 2,
                            boxShadow: theme.shadows[3],
                        },
                    }}
                >
                    {/* User Info Section */}
                    <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${theme.palette.divider}` }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar
                                sx={{
                                    width: 48,
                                    height: 48,
                                    bgcolor: theme.palette.primary.main,
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                }}
                            >
                                {user?.companyName?.charAt(0) || user?.contactPerson?.name?.charAt(0) || 'U'}
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle1" fontWeight="600">
                                    {user?.companyName || user?.contactPerson?.name || 'User Name'}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {user?.email || 'user@example.com'}
                                </Typography>
                                <Chip
                                    label={user?.role === 'corporate' ? 'Corporate Admin' : 'Employee'}
                                    size="small"
                                    sx={{
                                        mt: 0.5,
                                        height: 20,
                                        fontSize: '0.625rem',
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        color: theme.palette.primary.main,
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>

                    {/* Menu Items */}
                    <MenuItem onClick={() => handleNavigation('/dashboard')}>
                        <Dashboard sx={{ mr: 1.5, fontSize: 20 }} />
                        Dashboard
                    </MenuItem>
                    <MenuItem onClick={() => handleNavigation('/profile')}>
                        <Person sx={{ mr: 1.5, fontSize: 20 }} />
                        My Profile
                    </MenuItem>
                    <MenuItem onClick={() => handleNavigation('/settings')}>
                        <Settings sx={{ mr: 1.5, fontSize: 20 }} />
                        Settings
                    </MenuItem>
                    <MenuItem onClick={() => handleNavigation('/help')}>
                        <Help sx={{ mr: 1.5, fontSize: 20 }} />
                        Help & Support
                    </MenuItem>
                    <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, mt: 1 }}>
                        <MenuItem onClick={handleLogout} sx={{ color: theme.palette.error.main }}>
                            <Logout sx={{ mr: 1.5, fontSize: 20 }} />
                            Logout
                        </MenuItem>
                    </Box>
                </Menu>

                {/* Notifications Menu */}
                <Menu
                    anchorEl={notificationAnchor}
                    open={Boolean(notificationAnchor)}
                    onClose={handleNotificationClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                        sx: {
                            mt: 1,
                            width: 320,
                            maxHeight: 400,
                            borderRadius: 2,
                        },
                    }}
                >
                    <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
                        <Typography variant="subtitle2" fontWeight="600">
                            Notifications
                        </Typography>
                    </Box>
                    <MenuItem>
                        <Box>
                            <Typography variant="body2" fontWeight="500">
                                New reward available!
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                You have earned 500 points
                            </Typography>
                        </Box>
                    </MenuItem>
                    <MenuItem>
                        <Box>
                            <Typography variant="body2" fontWeight="500">
                                Team meeting at 3 PM
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Join the meeting room
                            </Typography>
                        </Box>
                    </MenuItem>
                    <MenuItem>
                        <Box>
                            <Typography variant="body2" fontWeight="500">
                                Performance review completed
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Check your feedback
                            </Typography>
                        </Box>
                    </MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    );
}