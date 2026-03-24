     'use client';

import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Avatar,
    Button,
    IconButton,
    InputBase,
    Chip,
    Stack,
    alpha,
    Divider,
    Badge,
    Tooltip,
    AvatarGroup,
} from '@mui/material';
import {
    Star,
    Celebration,
    CardGiftcard,
    Search,
    NotificationsNone,
    Settings,
    ExpandMore,
    PhotoCamera,
    EmojiEmotions,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

export default function RightSection() {
    const theme = useTheme();

    return (
        <Box sx={{ maxWidth: 900, mx: 'auto', p: 3 }}>
            {/* Main Content Area with Action Buttons */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                }}
            >
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h5" fontWeight="700" gutterBottom>
                        Wall of Fame
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Start recognizing excellence in your team
                    </Typography>
                </Box>

                {/* Action Buttons Grid */}
                <Box sx={{ mb: 5 }}>
                    <Typography variant="subtitle2" fontWeight="600" sx={{ mb: 2, color: 'text.secondary' }}>
                        QUICK ACTIONS
                    </Typography>
                    
                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 2,
                        }}
                    >
                        {/* Recognize Button */}
                        <Button
                            variant="contained"
                            startIcon={<Star />}
                            sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                borderRadius: 3,
                                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.3)}`,
                                '&:hover': {
                                    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                                    transform: 'translateY(-2px)',
                                    boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.4)}`,
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Recognize
                        </Button>

                        {/* Guest Button */}
                        <Button
                            variant="outlined"
                            startIcon={<Celebration />}
                            sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                borderRadius: 3,
                                borderColor: alpha(theme.palette.warning.main, 0.5),
                                color: theme.palette.warning.main,
                                '&:hover': {
                                    borderColor: theme.palette.warning.main,
                                    bgcolor: alpha(theme.palette.warning.main, 0.04),
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Guest
                        </Button>

                        {/* Gift Button */}
                        <Button
                            variant="outlined"
                            startIcon={<CardGiftcard />}
                            sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                borderRadius: 3,
                                borderColor: alpha(theme.palette.success.main, 0.5),
                                color: theme.palette.success.main,
                                '&:hover': {
                                    borderColor: theme.palette.success.main,
                                    bgcolor: alpha(theme.palette.success.main, 0.04),
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Gift
                        </Button>

                        {/* Search Button */}
                        <Button
                            variant="outlined"
                            startIcon={<Search />}
                            sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                borderRadius: 3,
                                borderColor: alpha(theme.palette.info.main, 0.5),
                                color: theme.palette.info.main,
                                '&:hover': {
                                    borderColor: theme.palette.info.main,
                                    bgcolor: alpha(theme.palette.info.main, 0.04),
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Search
                        </Button>
                    </Stack>
                </Box>

                {/* Recent Recognitions */}
                <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="subtitle2" fontWeight="600" color="text.secondary">
                            RECENT RECOGNITIONS
                        </Typography>
                        <Button size="small" endIcon={<ExpandMore />}>
                            View All
                        </Button>
                    </Box>

                    <Stack spacing={2}>
                        {[
                            { name: 'Sarah Chen', action: 'recognized', target: 'Mike Ross', time: '2 min ago', icon: <Star sx={{ fontSize: 16, color: '#f59e0b' }} /> },
                            { name: 'John Doe', action: 'greeted', target: 'Team', time: '15 min ago', icon: <Celebration sx={{ fontSize: 16, color: '#10b981' }} /> },
                            { name: 'Emma Watson', action: 'gifted', target: 'Lisa Park', time: '1 hour ago', icon: <CardGiftcard sx={{ fontSize: 16, color: '#2563eb' }} /> },
                        ].map((item, index) => (
                            <Box
                                key={index}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    p: 2,
                                    borderRadius: 2,
                                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                                    '&:hover': {
                                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                                    },
                                }}
                            >
                                <Avatar sx={{ width: 32, height: 32, bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                                    {item.name.charAt(0)}
                                </Avatar>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2">
                                        <strong>{item.name}</strong> {item.action}{' '}
                                        <strong>{item.target}</strong>
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {item.time}
                                    </Typography>
                                </Box>
                                {item.icon}
                            </Box>
                        ))}
                    </Stack>
                </Box>

                {/* Quick Stats */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-around',
                        mt: 4,
                        pt: 3,
                        borderTop: '1px solid',
                        borderColor: 'divider',
                    }}
                >
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight="700" color="primary.main">
                            24
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Recognitions
                        </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight="700" color="secondary.main">
                            13
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Badges Earned
                        </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight="700" color="success.main">
                            8
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Gifts Sent
                        </Typography>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}