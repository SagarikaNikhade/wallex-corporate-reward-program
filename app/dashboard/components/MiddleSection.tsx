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
    Badge,
    Tooltip,
    Card,
    CardHeader,
    CardContent,
    CardActions,
    Collapse,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Divider,
    Grow,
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
    Favorite,
    FavoriteBorder,
    Comment,
    Share,
    MoreVert,
    Bookmark,
    BookmarkBorder,
    Flag,
    Delete,
    Edit,
    Send,
    Verified,
    MilitaryTech,
    Whatshot,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

// Mock data for recognition posts
const recognitionPosts = [
    {
        id: 1,
        user: {
            name: 'Sarah Chen',
            role: 'Engineering Manager',
            avatar: 'SC',
            verified: true,
        },
        recipient: {
            name: 'Mike Ross',
            role: 'Senior Developer',
            avatar: 'MR',
        },
        type: 'recognize',
        message: 'Outstanding work on the Q4 project delivery! Mike went above and beyond to ensure we met all deadlines with exceptional quality.',
        timestamp: '2 hours ago',
        likes: 45,
        comments: 12,
        shares: 5,
        liked: false,
        saved: false,
        badges: ['Team Player', 'Innovator'],
    },
    {
        id: 2,
        user: {
            name: 'John Doe',
            role: 'Product Manager',
            avatar: 'JD',
            verified: true,
        },
        recipient: {
            name: 'Marketing Team',
            role: '',
            avatar: 'MT',
        },
        type: 'greet',
        message: 'Shout out to the entire marketing team for the amazing campaign launch! The creativity and execution were top-notch. 🎉',
        timestamp: '5 hours ago',
        likes: 128,
        comments: 24,
        shares: 15,
        liked: true,
        saved: false,
        badges: ['Leadership', 'Creative'],
    },
    {
        id: 3,
        user: {
            name: 'Emma Watson',
            role: 'HR Director',
            avatar: 'EW',
            verified: true,
        },
        recipient: {
            name: 'Lisa Park',
            role: 'Team Lead',
            avatar: 'LP',
        },
        type: 'gift',
        message: 'Thank you Lisa for mentoring 5 new hires this quarter! Your dedication to building our team culture is invaluable. Enjoy the wellness gift card! 🎁',
        timestamp: '1 day ago',
        likes: 89,
        comments: 8,
        shares: 3,
        liked: false,
        saved: true,
        badges: ['Mentor', 'Culture Champion'],
    },
    {
        id: 4,
        user: {
            name: 'Alex Thompson',
            role: 'Sales Director',
            avatar: 'AT',
            verified: false,
        },
        recipient: {
            name: 'David Kim',
            role: 'Account Executive',
            avatar: 'DK',
        },
        type: 'recognize',
        message: "David just closed the biggest deal of the quarter! His persistence and client relationship skills are unmatched. Let's celebrate this win! 🏆",
        timestamp: '2 days ago',
        likes: 234,
        comments: 45,
        shares: 22,
        liked: true,
        saved: false,
        badges: ['Top Performer', 'Deal Closer'],
    },
    {
        id: 5,
        user: {
            name: 'Rachel Green',
            role: 'Creative Director',
            avatar: 'RG',
            verified: true,
        },
        recipient: {
            name: 'Design Team',
            role: '',
            avatar: 'DT',
        },
        type: 'greet',
        message: 'The new brand identity is live and the feedback has been incredible! So proud of the design team\'s vision and execution. ✨',
        timestamp: '3 days ago',
        likes: 312,
        comments: 56,
        shares: 28,
        liked: true,
        saved: true,
        badges: ['Creative Excellence', 'Visionary'],
    },
    {
        id: 6,
        user: {
            name: 'James Wilson',
            role: 'CTO',
            avatar: 'JW',
            verified: true,
        },
        recipient: {
            name: 'Engineering Team',
            role: '',
            avatar: 'ET',
        },
        type: 'recognize',
        message: 'The engineering team just shipped the biggest feature release of the year! Proud of everyone\'s hard work and dedication. 🚀',
        timestamp: '4 days ago',
        likes: 456,
        comments: 89,
        shares: 67,
        liked: false,
        saved: false,
        badges: ['Innovation', 'Excellence'],
    },
];

// Post Type Icons and Colors
const postTypeConfig = {
    recognize: { icon: Star, color: '#f59e0b', bgColor: '#f59e0b', label: 'Recognized' },
    greet: { icon: Celebration, color: '#10b981', bgColor: '#10b981', label: 'Greeted' },
    gift: { icon: CardGiftcard, color: '#2563eb', bgColor: '#2563eb', label: 'Gifted' },
};

// Individual Post Component
function RecognitionPost({ post }: { post: typeof recognitionPosts[0] }) {
    const theme = useTheme();
    const [expanded, setExpanded] = React.useState(false);
    const [liked, setLiked] = React.useState(post.liked);
    const [saved, setSaved] = React.useState(post.saved);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    
    const TypeIcon = postTypeConfig[post.type as keyof typeof postTypeConfig].icon;
    const typeColor = postTypeConfig[post.type as keyof typeof postTypeConfig].color;
    const typeLabel = postTypeConfig[post.type as keyof typeof postTypeConfig].label;

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <Card
            sx={{
                mb: 2,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                    transform: 'translateY(-2px)',
                },
                position: 'relative',
                overflow: 'visible',
            }}
        >
            {/* Type Badge */}
            <Chip
                icon={<TypeIcon sx={{ fontSize: 14 }} />}
                label={typeLabel}
                size="small"
                sx={{
                    position: 'absolute',
                    top: -10,
                    left: 20,
                    bgcolor: typeColor,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    boxShadow: `0 4px 8px ${alpha(typeColor, 0.3)}`,
                    '& .MuiChip-icon': {
                        color: 'white',
                    },
                }}
            />

            <CardHeader
                avatar={
                    <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                            post.user.verified && (
                                <Tooltip title="Verified">
                                    <Verified sx={{ fontSize: 14, color: '#2563eb', bgcolor: 'white', borderRadius: '50%' }} />
                                </Tooltip>
                            )
                        }
                    >
                        <Avatar
                            sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                color: 'primary.main',
                                width: 48,
                                height: 48,
                            }}
                        >
                            {post.user.avatar}
                        </Avatar>
                    </Badge>
                }
                action={
                    <IconButton onClick={handleMenuOpen}>
                        <MoreVert />
                    </IconButton>
                }
                title={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1" fontWeight="600">
                            {post.user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            → {post.recipient.name}
                        </Typography>
                    </Box>
                }
                subheader={
                    <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                            {post.user.role} • {post.timestamp}
                        </Typography>
                        {post.recipient.role && (
                            <Typography variant="caption" color="text.secondary">
                                {post.recipient.role}
                            </Typography>
                        )}
                    </Box>
                }
            />

            <CardContent sx={{ pt: 0 }}>
                <Typography variant="body1" sx={{ mb: 2 }}>
                    {post.message}
                </Typography>

                {/* Badges */}
                {post.badges.length > 0 && (
                    <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        {post.badges.map((badge, index) => (
                            <Chip
                                key={index}
                                label={badge}
                                size="small"
                                icon={<MilitaryTech sx={{ fontSize: 14 }} />}
                                sx={{
                                    bgcolor: alpha(typeColor, 0.1),
                                    color: typeColor,
                                    fontSize: '0.7rem',
                                }}
                            />
                        ))}
                    </Stack>
                )}
            </CardContent>

            <CardActions disableSpacing sx={{ px: 2, pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
                    <IconButton 
                        onClick={() => setLiked(!liked)}
                        sx={{
                            color: liked ? '#f44336' : 'text.secondary',
                            '&:hover': {
                                bgcolor: alpha('#f44336', 0.1),
                            },
                        }}
                    >
                        {liked ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                    <Typography variant="caption" color="text.secondary" sx={{ minWidth: 30 }}>
                        {post.likes + (liked && !post.liked ? 1 : 0)}
                    </Typography>

                    <IconButton sx={{ color: 'text.secondary' }}>
                        <Comment />
                    </IconButton>
                    <Typography variant="caption" color="text.secondary" sx={{ minWidth: 30 }}>
                        {post.comments}
                    </Typography>

                    <IconButton sx={{ color: 'text.secondary' }}>
                        <Share />
                    </IconButton>

                    <Box sx={{ flex: 1 }} />

                    <IconButton 
                        onClick={() => setSaved(!saved)}
                        sx={{
                            color: saved ? 'primary.main' : 'text.secondary',
                        }}
                    >
                        {saved ? <Bookmark /> : <BookmarkBorder />}
                    </IconButton>
                </Box>
            </CardActions>

            {/* Comments Section (Expandable) */}
            <Collapse in={expanded} timeout="auto" unmountOnExit>
                <CardContent sx={{ pt: 0, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="subtitle2" gutterBottom>
                        Comments
                    </Typography>
                    
                    <Stack spacing={2}>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Avatar sx={{ width: 24, height: 24, fontSize: '0.8rem' }}>JD</Avatar>
                            <Box>
                                <Typography variant="caption" fontWeight="600">
                                    John Doe
                                </Typography>
                                <Typography variant="caption" display="block" color="text.secondary">
                                    Well deserved! 👏
                                </Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Avatar sx={{ width: 24, height: 24, fontSize: '0.8rem' }}>JS</Avatar>
                            <Box>
                                <Typography variant="caption" fontWeight="600">
                                    Jane Smith
                                </Typography>
                                <Typography variant="caption" display="block" color="text.secondary">
                                    Amazing work! Keep it up 🚀
                                </Typography>
                            </Box>
                        </Box>
                    </Stack>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                        <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem' }}>U</Avatar>
                        <InputBase
                            placeholder="Add a comment..."
                            fullWidth
                            sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.04),
                                borderRadius: 4,
                                px: 2,
                                py: 0.5,
                                fontSize: '0.9rem',
                            }}
                        />
                        <IconButton size="small" color="primary">
                            <Send sx={{ fontSize: 18 }} />
                        </IconButton>
                    </Box>
                </CardContent>
            </Collapse>

            {/* Expand/Collapse Button */}
            <Box sx={{ display: 'flex', justifyContent: 'center', pb: 1 }}>
                <IconButton 
                    onClick={() => setExpanded(!expanded)}
                    size="small"
                    sx={{
                        transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s',
                    }}
                >
                    <ExpandMore />
                </IconButton>
            </Box>

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <Edit fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <Flag fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Report</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
                    <ListItemIcon>
                        <Delete fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText>Delete</ListItemText>
                </MenuItem>
            </Menu>
        </Card>
    );
}

export default function MiddleSection() {
    const theme = useTheme();

    return (
        <Box sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            bgcolor: 'background.paper',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden', // Hide overflow on container
        }}>
            {/* Fixed Header Section */}
            <Box sx={{ p: 3, pb: 2 }}>
                {/* Top Bar with Profile and Search */}
                <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Badge
                            overlap="circular"
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            badgeContent={
                                <Tooltip title="Change photo">
                                    <Avatar
                                        sx={{
                                            width: 24,
                                            height: 24,
                                            bgcolor: 'primary.main',
                                            cursor: 'pointer',
                                            border: '2px solid white',
                                        }}
                                    >
                                        <PhotoCamera sx={{ fontSize: 14 }} />
                                    </Avatar>
                                </Tooltip>
                            }
                        >
                            <Avatar
                                sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                                    color: 'primary.main',
                                    border: '2px solid',
                                    borderColor: 'primary.main',
                                }}
                            >
                                <EmojiEmotions sx={{ fontSize: 30 }} />
                            </Avatar>
                        </Badge>

                        <Box sx={{ flex: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="h6" fontWeight="600">
                                    Good Morning, John! ☀️
                                </Typography>
                                <Chip
                                    label="Online"
                                    size="small"
                                    sx={{
                                        bgcolor: alpha('#10b981', 0.1),
                                        color: '#10b981',
                                        height: 24,
                                        '& .MuiChip-label': { px: 1, fontSize: '0.7rem', fontWeight: 600 },
                                    }}
                                />
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                                Ready to recognize someone today?
                            </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <IconButton
                                sx={{
                                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                                }}
                            >
                                <Badge badgeContent={3} color="error">
                                    <NotificationsNone />
                                </Badge>
                            </IconButton>

                            <IconButton
                                sx={{
                                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                                }}
                            >
                                <Settings />
                            </IconButton>
                        </Box>
                    </Box>

                    {/* Search Bar */}
                    <Paper
                        elevation={0}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            bgcolor: alpha(theme.palette.primary.main, 0.04),
                            borderRadius: 3,
                            px: 2,
                            py: 0.5,
                            mt: 2,
                            border: '1px solid',
                            borderColor: 'divider',
                        }}
                    >
                        <Search sx={{ color: 'text.secondary', fontSize: 20, mr: 1 }} />
                        <InputBase
                            placeholder="Search employees, rewards..."
                            fullWidth
                            sx={{
                                '& .MuiInputBase-input': {
                                    py: 1,
                                    fontSize: '0.9rem',
                                },
                            }}
                        />
                        <Chip
                            label="⌘K"
                            size="small"
                            sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                color: 'text.secondary',
                                height: 24,
                                fontSize: '0.7rem',
                            }}
                        />
                    </Paper>
                </Box>

                {/* Action Buttons */}
                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                    <Button
                        variant="contained"
                        startIcon={<Star />}
                        fullWidth
                        sx={{
                            py: 1,
                            borderRadius: 2,
                            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        }}
                    >
                        Recognize
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Celebration />}
                        fullWidth
                        sx={{
                            py: 1,
                            borderRadius: 2,
                            borderColor: alpha('#10b981', 0.5),
                            color: '#10b981',
                        }}
                    >
                        Guest
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<CardGiftcard />}
                        fullWidth
                        sx={{
                            py: 1,
                            borderRadius: 2,
                            borderColor: alpha(theme.palette.primary.main, 0.5),
                            color: theme.palette.primary.main,
                        }}
                    >
                        Gift
                    </Button>
                </Stack>

                {/* Header */}
                <Box sx={{ mb: 2 }}>
                    <Typography variant="h6" fontWeight="700">
                        Recognition Feed
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        See what your colleagues are celebrating
                    </Typography>
                </Box>

                {/* Filter Chips */}
                <Stack direction="row" spacing={1} sx={{ mb: 2, overflowX: 'auto', pb: 1 }}>
                    <Chip label="All Posts" color="primary" size="small" />
                    <Chip icon={<Star />} label="Recognitions" variant="outlined" size="small" />
                    <Chip icon={<Celebration />} label="Greetings" variant="outlined" size="small" />
                    <Chip icon={<CardGiftcard />} label="Gifts" variant="outlined" size="small" />
                    <Chip icon={<Whatshot />} label="Trending" variant="outlined" size="small" />
                </Stack>
            </Box>

            {/* Scrollable Posts Section */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: 'auto',
                    px: 3,
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: alpha(theme.palette.primary.main, 0.05),
                        borderRadius: '10px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: alpha(theme.palette.primary.main, 0.3),
                        borderRadius: '10px',
                        '&:hover': {
                            background: alpha(theme.palette.primary.main, 0.5),
                        },
                    },
                }}
            >
                <Stack spacing={2} sx={{ pb: 3 }}>
                    {recognitionPosts.map((post) => (
                        <Grow in={true} key={post.id} timeout={500}>
                            <Box>
                                <RecognitionPost post={post} />
                            </Box>
                        </Grow>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}