// app/dashboard/components/SendRecognitionModal.tsx
'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
  FormHelperText,
} from '@mui/material';
import {
  Close as CloseIcon,
  Search as SearchIcon,
  Star as StarIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { useRecognition } from '@/app/hooks/useRecognition';
import { useEmployees } from '@/app/hooks/useEmployees';

interface SendRecognitionModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const EXPIRY_OPTIONS = [
  { label: '1 Day', value: 1, unit: 'days' },
  { label: '7 Days', value: 7, unit: 'days' },
  { label: '30 Days', value: 30, unit: 'days' },
  { label: 'Never Expires', value: null, unit: 'never' },
];

export default function SendRecognitionModal({ open, onClose, onSuccess }: SendRecognitionModalProps) {
  const { sendRecognition, getCategories, loading } = useRecognition();
  const { employees, fetchEmployees } = useEmployees();
  
  const [categories, setCategories] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [points, setPoints] = useState(10);
  const [expiry, setExpiry] = useState<{ value: number | null; unit: string }>({ value: 7, unit: 'days' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      fetchEmployees({ limit: 100 });
      loadCategories();
    }
  }, [open]);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
      if (data.length > 0) {
        setSelectedCategory(data[0]);
        setPoints(data[0].defaultPoints);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const filteredEmployees = employees.filter(emp =>
    `${emp.firstName} ${emp.lastName} ${emp.email}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCategoryChange = (categoryId: string) => {
    const category = categories.find(c => c._id === categoryId);
    if (category) {
      setSelectedCategory(category);
      setPoints(category.defaultPoints);
    }
  };

  const handleSubmit = async () => {
    if (!selectedEmployee) {
      setError('Please select an employee to recognize');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a recognition message');
      return;
    }
    if (points <= 0) {
      setError('Points must be greater than 0');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      let expiresAt = new Date();
      if (expiry.value !== null) {
        expiresAt.setDate(expiresAt.getDate() + expiry.value);
      } else {
        expiresAt = new Date('2099-12-31'); // Never expires
      }

      await sendRecognition({
        recipientId: selectedEmployee._id,
        message: message.trim(),
        categoryId: selectedCategory._id,
        points,
        expiresAt,
      });

      onSuccess();
      onClose();
      resetForm();
    } catch (err: any) {
      setError(err.message || 'Failed to send recognition');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedEmployee(null);
    setSearchTerm('');
    setMessage('');
    setPoints(selectedCategory?.defaultPoints || 10);
    setExpiry({ value: 7, unit: 'days' });
    setError('');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={700}>
          Send Recognition 🎉
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Who are you recognizing?
          </Typography>
          <TextField
            fullWidth
            placeholder="Search employee by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          
          <Box sx={{ maxHeight: 200, overflowY: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1 }}>
            {filteredEmployees.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                No employees found
              </Typography>
            ) : (
              filteredEmployees.map(emp => (
                <Box
                  key={emp._id}
                  onClick={() => setSelectedEmployee(emp)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 1.5,
                    borderRadius: 2,
                    cursor: 'pointer',
                    bgcolor: selectedEmployee?._id === emp._id ? 'action.selected' : 'transparent',
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <Avatar>{emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}</Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={500}>
                      {emp.firstName} {emp.lastName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {emp.role} • {emp.department}
                    </Typography>
                  </Box>
                  {selectedEmployee?._id === emp._id && (
                    <Chip label="Selected" size="small" color="primary" />
                  )}
                </Box>
              ))
            )}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Recognition Category
          </Typography>
          <FormControl fullWidth>
            <Select
              value={selectedCategory?._id || ''}
              onChange={(e) => handleCategoryChange(e.target.value)}
              renderValue={(value) => {
                const category = categories.find(c => c._id === value);
                return category ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography>{category.icon}</Typography>
                    <Typography>{category.name}</Typography>
                    <Chip label={`${category.defaultPoints} pts`} size="small" sx={{ ml: 1 }} />
                  </Box>
                ) : null;
              }}
            >
              {categories.map(cat => (
                <MenuItem key={cat._id} value={cat._id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography>{cat.icon}</Typography>
                    <Typography>{cat.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({cat.defaultPoints} points)
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Recognition Message
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Write a heartfelt message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            helperText={`${message.length}/500 characters`}
            inputProps={{ maxLength: 500 }}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Points to Award
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={points}
              onChange={(e) => setPoints(parseInt(e.target.value) || 0)}
              InputProps={{
                startAdornment: <InputAdornment position="start">⭐</InputAdornment>,
              }}
            />
          </Box>
          
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Recognition Expires
            </Typography>
            <FormControl fullWidth>
              <Select
                value={expiry.value !== null ? `${expiry.value}_${expiry.unit}` : 'never'}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'never') {
                    setExpiry({ value: null, unit: 'never' });
                  } else {
                    const [value, unit] = val.split('_');
                    setExpiry({ value: parseInt(value), unit });
                  }
                }}
              >
                {EXPIRY_OPTIONS.map(opt => (
                  <MenuItem key={opt.label} value={opt.value !== null ? `${opt.value}_${opt.unit}` : 'never'}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={submitting || !selectedEmployee || !message.trim()}
          startIcon={submitting ? <CircularProgress size={20} /> : <StarIcon />}
        >
          {submitting ? 'Sending...' : 'Send Recognition'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}