'use client';

import React from 'react';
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
    Card,
    CardContent,
    AvatarGroup,
    Tooltip,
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
    Badge,
    BusinessCenter,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

export default function LeftSideSection() {
    const theme = useTheme();

    return (
        <Box sx={{ p: 3 }}>
            {/* 🌟 Beautiful User Profile Card */}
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
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '150px',
                        height: '150px',
                        background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 70%)`,
                        borderRadius: '50%',
                    },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100px',
                        height: '100px',
                        background: `radial-gradient(circle, ${alpha(theme.palette.secondary.main, 0.1)} 0%, transparent 70%)`,
                        borderRadius: '50%',
                    },
                }}
            >
                {/* User Info Row */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, position: 'relative', zIndex: 1 }}>
                    {/* Avatar with badge */}
                    <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                            <Tooltip title="Verified Employee">
                                <Avatar
                                    sx={{
                                        width: 24,
                                        height: 24,
                                        bgcolor: 'success.main',
                                        border: '2px solid white',
                                    }}
                                >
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
                            <Typography variant="h3" fontWeight="600">JD</Typography>
                        </Avatar>
                    </Badge>

                    {/* User Details */}
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" fontWeight="700" gutterBottom>
                            John Doe
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <BusinessCenter sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                                Senior Product Manager
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Badge sx={{ fontSize: 14, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                                Employee ID: EMP-2024-089
                            </Typography>
                        </Box>
                    </Box>

                    {/* Edit Button */}
                    <IconButton
                        sx={{
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            '&:hover': {
                                bgcolor: alpha(theme.palette.primary.main, 0.2),
                            },
                        }}
                    >
                        <ArrowForward fontSize="small" />
                    </IconButton>
                </Box>

                {/* Stats Cards */}
                <Grid container spacing={2} sx={{ position: 'relative', zIndex: 1, mb: 2 }}>
                    {/* Vouchers Card */}
                    <Grid size={{ xs: 4 }}>
                        <Paper
                            sx={{
                                p: 2,
                                textAlign: 'center',
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: alpha(theme.palette.primary.main, 0.2),
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.2)}`,
                                },
                            }}
                        >
                            <Avatar
                                sx={{
                                    mx: 'auto',
                                    mb: 1,
                                    bgcolor: alpha(theme.palette.primary.main, 0.2),
                                    color: 'primary.main',
                                    width: 40,
                                    height: 40,
                                }}
                            >
                                <LocalOffer fontSize="small" />
                            </Avatar>
                            <Typography variant="h6" fontWeight="700" color="primary.main">
                                10
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Vouchers
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Coupons Card */}
                    <Grid size={{ xs: 4 }}>
                        <Paper
                            sx={{
                                p: 2,
                                textAlign: 'center',
                                bgcolor: alpha(theme.palette.secondary.main, 0.08),
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: alpha(theme.palette.secondary.main, 0.2),
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: `0 8px 16px ${alpha(theme.palette.secondary.main, 0.2)}`,
                                },
                            }}
                        >
                            <Avatar
                                sx={{
                                    mx: 'auto',
                                    mb: 1,
                                    bgcolor: alpha(theme.palette.secondary.main, 0.2),
                                    color: 'secondary.main',
                                    width: 40,
                                    height: 40,
                                }}
                            >
                                <CardGiftcard fontSize="small" />
                            </Avatar>
                            <Typography variant="h6" fontWeight="700" color="secondary.main">
                                10
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Coupons
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Points Card */}
                    <Grid size={{ xs: 4 }}>
                        <Paper
                            sx={{
                                p: 2,
                                textAlign: 'center',
                                background: `linear-gradient(135deg, ${alpha('#f59e0b', 0.1)} 0%, ${alpha('#f59e0b', 0.2)} 100%)`,
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: alpha('#f59e0b', 0.3),
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: `0 8px 16px ${alpha('#f59e0b', 0.2)}`,
                                },
                            }}
                        >
                            <Avatar
                                sx={{
                                    mx: 'auto',
                                    mb: 1,
                                    bgcolor: alpha('#f59e0b', 0.2),
                                    color: '#f59e0b',
                                    width: 40,
                                    height: 40,
                                }}
                            >
                                <Token fontSize="small" />
                            </Avatar>
                            <Typography variant="h6" fontWeight="700" sx={{ color: '#f59e0b' }}>
                                10K
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Points
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Progress to Next Tier */}
                <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" fontWeight="600">
                            Gold Tier Progress
                        </Typography>
                        <Chip
                            label="Silver"
                            size="small"
                            sx={{
                                bgcolor: alpha('#94a3b8', 0.2),
                                color: '#64748b',
                                fontWeight: 600,
                            }}
                        />
                    </Box>
                    <LinearProgress
                        variant="determinate"
                        value={65}
                        sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            '& .MuiLinearProgress-bar': {
                                bgcolor: 'primary.main',
                                borderRadius: 4,
                                backgroundImage: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                            },
                        }}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                            2,450 / 5,000 points
                        </Typography>
                        <Typography variant="caption" color="primary.main" fontWeight="600">
                            65%
                        </Typography>
                    </Box>
                </Box>
            </Paper>

            {/* Rest of your dashboard content will go here */}
            {/* ... */}
        </Box>
    );
}