'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  Chip,
  InputAdornment,
  TextField,
  IconButton,
  Button,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Divider,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Star as StarIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  MoreVert as MoreIcon,
  Send as SendIcon,
  ExpandMore as ExpandMoreIcon,
  Verified as VerifiedIcon,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useRecognition } from '@/app/hooks/useRecognition';
import { useUser } from '@/contexts/UserContext';
import SendRecognitionModal from '@/components/SendRecognitionModal';

export default function CorporateRecognitionFeed() {
  const theme = useTheme();
  const { user } = useUser();
  const [recognitions, setRecognitions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentText, setCommentText] = useState<Record<string, string>>({});

  const { fetchRecognitions, toggleLike, addComment, getComments, getUserPoints } = useRecognition();

  useEffect(() => {
    loadRecognitions();
  }, [activeTab, searchQuery]);

  const loadRecognitions = async () => {
    setLoading(true);
    try {
      const type = activeTab === 0 ? 'all' : activeTab === 1 ? 'received' : 'sent';
      const result = await fetchRecognitions({
        type,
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

  const handleLike = async (recognitionId: string) => {
    try {
      await toggleLike(recognitionId);
      await loadRecognitions();
    } catch (err) {
      console.error('Failed to like:', err);
    }
  };

  const handleAddComment = async (recognitionId: string) => {
    const comment = commentText[recognitionId];
    if (!comment?.trim()) return;
    
    try {
      await addComment(recognitionId, comment);
      setCommentText(prev => ({ ...prev, [recognitionId]: '' }));
      await loadRecognitions();
      // Reload comments for this recognition
      const comments = await getComments(recognitionId);
      setRecognitions(prev => prev.map(r => 
        r._id === recognitionId ? { ...r, comments: comments } : r
      ));
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const toggleComments = async (recognitionId: string) => {
    const isExpanded = expandedComments[recognitionId];
    if (!isExpanded) {
      try {
        const comments = await getComments(recognitionId);
        setRecognitions(prev => prev.map(r => 
          r._id === recognitionId ? { ...r, comments: comments } : r
        ));
      } catch (err) {
        console.error('Failed to load comments:', err);
      }
    }
    setExpandedComments(prev => ({ ...prev, [recognitionId]: !isExpanded }));
  };

  const RecognitionCard = ({ recognition }: { recognition: any }) => {
    const isExpanded = expandedComments[recognition._id];
    const comment = commentText[recognition._id] || '';

    return (
      <Card sx={{ mb: 2, borderRadius: 3, position: 'relative' }}>
        <Chip
          icon={<StarIcon sx={{ fontSize: 14 }} />}
          label={recognition.categoryName}
          size="small"
          sx={{
            position: 'absolute',
            top: -2,
            left: 20,
            bgcolor: '#f59e0b',
            color: 'white',
            fontWeight: 600,
          }}
        />

        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Avatar sx={{ width: 48, height: 48 }}>
              {recognition.senderAvatar || recognition.senderName?.charAt(0)}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {recognition.senderName}
                </Typography>
                {recognition.senderRole && (
                  <Typography variant="caption" color="text.secondary">
                    • {recognition.senderRole}
                  </Typography>
                )}
              </Box>
              <Typography variant="caption" color="text.secondary">
                → {recognition.recipientName} • {recognition.recipientRole}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                {new Date(recognition.createdAt).toLocaleDateString()} • {new Date(recognition.createdAt).toLocaleTimeString()}
              </Typography>
            </Box>
            <Chip
              label={`${recognition.points} pts`}
              size="small"
              sx={{ bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}
            />
          </Box>

          <Typography variant="body1" sx={{ mb: 2 }}>
            {recognition.message}
          </Typography>

          <Divider sx={{ my: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={() => handleLike(recognition._id)} sx={{ color: recognition.liked ? '#f44336' : 'text.secondary' }}>
              {recognition.liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
            <Typography variant="caption">{recognition.likesCount}</Typography>

            <IconButton onClick={() => toggleComments(recognition._id)} sx={{ color: 'text.secondary' }}>
              <CommentIcon />
            </IconButton>
            <Typography variant="caption">{recognition.commentsCount}</Typography>

            <IconButton sx={{ color: 'text.secondary' }}>
              <ShareIcon />
            </IconButton>

            <Box sx={{ flex: 1 }} />

            <IconButton onClick={() => toggleComments(recognition._id)} size="small">
              <ExpandMoreIcon sx={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
            </IconButton>
          </Box>

          <Collapse in={isExpanded}>
            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle2" gutterBottom>
                Comments ({recognition.comments?.length || 0})
              </Typography>

              <Stack spacing={2} sx={{ mb: 2 }}>
                {recognition.comments?.map((comment: any) => (
                  <Box key={comment._id} sx={{ display: 'flex', gap: 1 }}>
                    <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem' }}>
                      {comment.userAvatar || comment.userName?.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="caption" fontWeight={600}>
                        {comment.userName}
                      </Typography>
                      <Typography variant="caption" display="block" color="text.secondary">
                        {comment.comment}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar sx={{ width: 28, height: 28 }}>
                  {user?.name?.charAt(0) || 'U'}
                </Avatar>
                <TextField
                  size="small"
                  placeholder="Add a comment..."
                  fullWidth
                  value={comment}
                  onChange={(e) => setCommentText(prev => ({ ...prev, [recognition._id]: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment(recognition._id)}
                  sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}
                />
                <IconButton size="small" color="primary" onClick={() => handleAddComment(recognition._id)}>
                  <SendIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
            </Box>
          </Collapse>
        </CardContent>
      </Card>
    );
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight="700" gutterBottom>
            Recognition Feed
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Celebrate achievements and recognize your team members
          </Typography>
        </Box>

        {/* Actions Bar */}
        <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                placeholder="Search recognitions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                size="small"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="contained"
                  startIcon={<StarIcon />}
                  onClick={() => setSendModalOpen(true)}
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  }}
                >
                  Send Recognition
                </Button>
                <Button variant="outlined" startIcon={<FilterIcon />}>
                  Filter
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="All Recognitions" />
          <Tab label="Received" />
          <Tab label="Sent" />
        </Tabs>

        {/* Content */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : recognitions.length === 0 ? (
          <Paper sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
            <StarIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No recognitions yet
            </Typography>
            <Button
              variant="contained"
              startIcon={<StarIcon />}
              onClick={() => setSendModalOpen(true)}
              sx={{ mt: 2 }}
            >
              Be the first to recognize someone!
            </Button>
          </Paper>
        ) : (
          <Box>
            {recognitions.map((recognition) => (
              <RecognitionCard key={recognition._id} recognition={recognition} />
            ))}
          </Box>
        )}

        {/* Send Recognition Modal */}
        <SendRecognitionModal
          open={sendModalOpen}
          onClose={() => setSendModalOpen(false)}
          onSuccess={() => {
            loadRecognitions();
          }}
        />
      </Container>
    </Box>
  );
}