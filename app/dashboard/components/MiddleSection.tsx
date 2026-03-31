// app/dashboard/components/MiddleSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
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
  CircularProgress,
  Alert,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
  TextField,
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
  Whatshot,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useRecognition } from '@/app/hooks/useRecognition';
import SendRecognitionModal from '@/components/SendRecognitionModal';

interface RecognitionPostProps {
  post: any;
  onLike: (id: string) => void;
  onComment: (id: string, comment: string) => void;
  currentUserId: string;
}

function RecognitionPost({ post, onLike, onComment, currentUserId }: RecognitionPostProps) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const { getComments, addComment } = useRecognition();

  const typeConfig: Record<string, any> = {
    default: { icon: Star, color: '#f59e0b', label: 'Recognized' },
  };

  const TypeIcon = typeConfig[post.categoryName?.toLowerCase()]?.icon || Star;
  const typeColor = typeConfig[post.categoryName?.toLowerCase()]?.color || '#f59e0b';
  const typeLabel = post.categoryName || 'Recognized';

  const handleLike = () => {
    setLiked(!liked);
    onLike(post._id);
  };

  const loadComments = async () => {
    if (!expanded && post.commentsCount > 0) {
      setLoadingComments(true);
      try {
        const data = await getComments(post._id);
        setComments(data || []);
      } catch (err) {
        console.error('Failed to load comments:', err);
      } finally {
        setLoadingComments(false);
      }
    }
    setExpanded(!expanded);
  };

  const handleSendComment = async () => {
    if (!commentText.trim()) return;
    try {
      await addComment(post._id, commentText);
      const data = await getComments(post._id);
      setComments(data || []);
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  return (
    <Paper
      sx={{
        mb: 2,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease',
        '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' },
        position: 'relative',
        overflow: 'visible',
      }}
    >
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
        }}
      />

      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Tooltip title="Verified">
                <Verified sx={{ fontSize: 14, color: '#2563eb', bgcolor: 'white', borderRadius: '50%' }} />
              </Tooltip>
            }
          >
            <Avatar sx={{ width: 48, height: 48, bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
              {post.senderAvatar || post.senderName?.charAt(0)}
            </Avatar>
          </Badge>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="subtitle1" fontWeight="600">
                {post.senderName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                → {post.recipientName}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary" display="block">
              {post.senderRole} • {new Date(post.createdAt).toLocaleDateString()}
            </Typography>
            {post.recipientRole && (
              <Typography variant="caption" color="text.secondary">
                {post.recipientRole} • {post.recipientDepartment}
              </Typography>
            )}
          </Box>
          <IconButton size="small">
            <MoreVert />
          </IconButton>
        </Box>

        <Typography variant="body1" sx={{ mb: 2 }}>
          {post.message}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            icon={<Star sx={{ fontSize: 14 }} />}
            label={`${post.points} points`}
            size="small"
            sx={{ bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}
          />
          <Chip
            icon={<Typography>{post.categoryIcon}</Typography>}
            label={post.categoryName}
            size="small"
            sx={{ bgcolor: alpha(post.categoryIcon === '🏆' ? '#f59e0b' : '#10b981', 0.1) }}
          />
        </Stack>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton onClick={handleLike} sx={{ color: liked ? '#f44336' : 'text.secondary' }}>
            {liked ? <Favorite /> : <FavoriteBorder />}
          </IconButton>
          <Typography variant="caption" color="text.secondary">
            {post.likesCount}
          </Typography>

          <IconButton onClick={loadComments} sx={{ color: 'text.secondary' }}>
            <Comment />
          </IconButton>
          <Typography variant="caption" color="text.secondary">
            {post.commentsCount}
          </Typography>

          <IconButton sx={{ color: 'text.secondary' }}>
            <Share />
          </IconButton>

          <Box sx={{ flex: 1 }} />
          
          <IconButton onClick={loadComments} size="small">
            <ExpandMore sx={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
          </IconButton>
        </Box>

        <Collapse in={expanded} timeout="auto">
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle2" gutterBottom>
              Comments
            </Typography>
            
            {loadingComments ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                <CircularProgress size={24} />
              </Box>
            ) : (
              <Stack spacing={2} sx={{ mb: 2 }}>
                {comments.map((comment: any) => (
                  <Box key={comment._id} sx={{ display: 'flex', gap: 1 }}>
                    <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem' }}>
                      {comment.userAvatar || comment.userName?.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="caption" fontWeight="600">
                        {comment.userName}
                      </Typography>
                      <Typography variant="caption" display="block" color="text.secondary">
                        {comment.comment}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem' }}>
                {currentUserId?.charAt(0) || 'U'}
              </Avatar>
              <TextField
                size="small"
                placeholder="Add a comment..."
                fullWidth
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
                sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}
              />
              <IconButton size="small" color="primary" onClick={handleSendComment}>
                <Send sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>
        </Collapse>
      </Box>
    </Paper>
  );
}

export default function MiddleSection() {
  const theme = useTheme();
  const [recognitions, setRecognitions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  const { fetchRecognitions, toggleLike, getUserPoints } = useRecognition();

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('userData');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadRecognitions();
    loadUserPoints();
  }, []);

  const loadRecognitions = async () => {
    setLoading(true);
    try {
      const result = await fetchRecognitions({
        type: activeFilter === 'all' ? undefined : activeFilter as any,
        search: searchQuery || undefined,
        limit: 50,
      });
      setRecognitions(result.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadUserPoints = async () => {
    try {
      const points = await getUserPoints();
      // Update points in localStorage or state
    } catch (err) {
      console.error('Failed to load points:', err);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadRecognitions();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, activeFilter]);

  const handleLike = async (recognitionId: string) => {
    try {
      await toggleLike(recognitionId);
      await loadRecognitions();
    } catch (err) {
      console.error('Failed to like:', err);
    }
  };

  const handleSendSuccess = () => {
    loadRecognitions();
    loadUserPoints();
  };

  const filters = [
    { id: 'all', label: 'All Posts', icon: null },
    { id: 'received', label: 'Received', icon: Star },
    { id: 'sent', label: 'Sent', icon: Celebration },
  ];

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      {/* Fixed Header */}
      <Box sx={{ p: 3, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Tooltip title="Change photo">
                <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', cursor: 'pointer', border: '2px solid white' }}>
                  <PhotoCamera sx={{ fontSize: 14 }} />
                </Avatar>
              </Tooltip>
            }
          >
            <Avatar sx={{ width: 56, height: 56, bgcolor: alpha(theme.palette.primary.main, 0.1), border: '2px solid', borderColor: 'primary.main' }}>
              <EmojiEmotions sx={{ fontSize: 30 }} />
            </Avatar>
          </Badge>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight="600">
              Good Morning, {user?.firstName || 'Employee'}! ☀️
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ready to recognize someone today?
            </Typography>
          </Box>
          <IconButton sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
            <Badge badgeContent={3} color="error">
              <NotificationsNone />
            </Badge>
          </IconButton>
          <IconButton sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
            <Settings />
          </IconButton>
        </Box>

        <Paper elevation={0} sx={{ display: 'flex', alignItems: 'center', bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 3, px: 2, py: 0.5, mb: 2, border: '1px solid', borderColor: 'divider' }}>
          <Search sx={{ color: 'text.secondary', fontSize: 20, mr: 1 }} />
          <InputBase
            placeholder="Search employees, recognitions..."
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ '& .MuiInputBase-input': { py: 1, fontSize: '0.9rem' } }}
          />
        </Paper>

        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<Star />}
            fullWidth
            onClick={() => setSendModalOpen(true)}
            sx={{ py: 1, borderRadius: 2, background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)` }}
          >
            Recognize
          </Button>
          <Button variant="outlined" startIcon={<Celebration />} fullWidth sx={{ py: 1, borderRadius: 2, borderColor: alpha('#10b981', 0.5), color: '#10b981' }}>
            Greet
          </Button>
          <Button variant="outlined" startIcon={<CardGiftcard />} fullWidth sx={{ py: 1, borderRadius: 2, borderColor: alpha(theme.palette.primary.main, 0.5) }}>
            Gift
          </Button>
        </Stack>

        <Typography variant="h6" fontWeight="700" sx={{ mb: 1 }}>
          Recognition Feed
        </Typography>

        <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1 }}>
          {filters.map(filter => (
            <Chip
              key={filter.id}
              icon={filter.icon ? <filter.icon sx={{ fontSize: 16 }} /> : undefined}
              label={filter.label}
              onClick={() => setActiveFilter(filter.id)}
              color={activeFilter === filter.id ? 'primary' : 'default'}
              variant={activeFilter === filter.id ? 'filled' : 'outlined'}
              size="small"
            />
          ))}
          <Chip icon={<Whatshot sx={{ fontSize: 16 }} />} label="Trending" variant="outlined" size="small" />
        </Stack>
      </Box>

      {/* Scrollable Posts */}
      <Box sx={{ flex: 1, overflowY: 'auto', px: 3, pb: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        ) : recognitions.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Star sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
            <Typography color="text.secondary" gutterBottom>
              No recognitions yet
            </Typography>
            <Button variant="contained" startIcon={<Star />} onClick={() => setSendModalOpen(true)}>
              Be the first to recognize someone!
            </Button>
          </Box>
        ) : (
          <Stack spacing={2}>
            {recognitions.map((post) => (
              <RecognitionPost
                key={post._id}
                post={post}
                onLike={handleLike}
                onComment={() => {}}
                currentUserId={user?.id || ''}
              />
            ))}
          </Stack>
        )}
      </Box>

      <SendRecognitionModal
        open={sendModalOpen}
        onClose={() => setSendModalOpen(false)}
        onSuccess={handleSendSuccess}
      />
    </Box>
  );
}