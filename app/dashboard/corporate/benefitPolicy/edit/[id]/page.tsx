'use client';

import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, TextField, FormControl, InputLabel,
  Select, MenuItem, Chip, Avatar, Paper, Grid, InputAdornment,
  Switch, FormControlLabel, Divider, Alert, Autocomplete,
  IconButton, Card, CardContent, Tooltip, useTheme, alpha,
  Snackbar, CircularProgress, Stepper, Step, StepLabel,
  Container, Breadcrumbs, Link as MuiLink, Dialog, DialogTitle,
  DialogContent, DialogActions, Checkbox,
} from '@mui/material';
import {
  ArrowForward, ArrowBack, Check, Delete, Upload,
  Groups, Person, Business, WorkspacePremium,
  Stars, MonetizationOn, LocalOffer,
  ConfirmationNumber, AccountBalanceWallet,
  SportsScore, Preview, Save, HelpOutline,
  EmojiEvents, FlashOn, Repeat, Build,
  KeyboardArrowRight, CardGiftcard, Search as SearchIcon,
  FilterList, CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
import { CreatePolicyDTO } from '@/app/types/benefitPolicy.types';

// ─── Types ────────────────────────────────────────────────────────

interface PolicyForm {
  policyType: string;
  benefitType: string;
  policyName: string;
  description: string;
  validFrom: string;
  validTo: string;
  document: File | null;
  rewardType: string;
  disbursementAmount: string;
  scheduleMode: string;
  scheduleType: string;
  triggerDay: number | null;
  triggerMonth: number | null;
  yearlyTrigger: string;
  oneTimeDate: string;
  notifyDaysBefore: number;
  isActive: boolean;
}

// ─── Constants ────────────────────────────────────────────────────

const POLICY_TYPES = [
  { value: 'one_time', label: 'One-Time', icon: <FlashOn />, desc: 'Single disbursement — spot award, referral', color: '#f59e0b' },
  { value: 'joining_bonus', label: 'Joining Bonus', icon: <CardGiftcard />, desc: 'Welcome bonus for new employees', color: '#ec489a' },
  { value: 'recurring', label: 'Recurring', icon: <Repeat />, desc: 'Repeating cycle allowance', color: '#3b82f6' },
  { value: 'milestone', label: 'Milestone', icon: <SportsScore />, desc: 'Achievement-based rewards', color: '#10b981' },
  { value: 'recognition', label: 'Recognition', icon: <EmojiEvents />, desc: 'Peer/manager recognition', color: '#8b5cf6' },
  { value: 'custom', label: 'Custom', icon: <Build />, desc: 'Fully manual control', color: '#ef4444' },
];

const BENEFIT_TYPES: Record<string, string[]> = {
  one_time: ['Spot Award', 'Referral Bonus', 'Project Completion', 'Signing Bonus'],
  joining_bonus: ['Joining Bonus'],
  recurring: ['Travel Allowance', 'Food Allowance', 'Internet Allowance', 'Health Allowance', 'Learning Budget'],
  milestone: ['Work Anniversary', 'Sales Target', 'Promotion Bonus', 'Certification Reward'],
  recognition: ['Birthday Reward', 'Marriage  Anniversary', 'Festival Bonus', 'Performance Award', 'Peer Recognition', 'Team Award'],
  custom: ['Custom Benefit'],
};

const REWARD_TYPES = [
  { value: 'points', label: 'Points', icon: <Stars />, color: '#f59e0b', desc: 'Redeemable reward points' },
  { value: 'coins', label: 'Coins', icon: <MonetizationOn />, color: '#10b981', desc: 'Internal currency coins' },
  { value: 'voucher', label: 'Voucher', icon: <LocalOffer />, color: '#3b82f6', desc: 'Brand gift vouchers' },
  { value: 'cash', label: 'Cash', icon: <AccountBalanceWallet />, color: '#8b5cf6', desc: 'Direct bank transfer' },
  { value: 'coupon', label: 'Coupon Code', icon: <ConfirmationNumber />, color: '#ef4444', desc: 'Discount coupon codes' },
];

const SCHEDULE_MODES = [
  { value: 'manual', label: 'Manual', desc: 'HR triggers this reward whenever needed', icon: '✋' },
  { value: 'automatic', label: 'Automatic', desc: 'System sends rewards automatically on set dates', icon: '🔁' },
];

const RECURRENCE_TYPES = [
  { value: 'one_time', label: 'One-time', desc: 'Triggers exactly once on a specific date' },
  { value: 'monthly', label: 'Monthly', desc: 'Repeats every month on a specific day' },
  { value: 'quarterly', label: 'Quarterly', desc: 'Repeats every 3 months (Jan, Apr, Jul, Oct)' },
  { value: 'half_yearly', label: 'Half-Yearly', desc: 'Repeats every 6 months (Jan & Jul, or custom)' },
  { value: 'yearly', label: 'Yearly', desc: 'Repeats every year on a specific date (e.g. birthday)' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const STEPS = ['Policy Identity', 'Reward Setup', 'Schedule'];

// ─── Helper Components ────────────────────────────────────────────

const PolicyTypeCard = ({ type, selected, onSelect }: any) => {
  const theme = useTheme();
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card
        onClick={() => onSelect(type.value)}
        sx={{
          cursor: 'pointer',
          border: `2px solid ${selected ? type.color : theme.palette.divider}`,
          borderRadius: 3,
          bgcolor: selected ? alpha(type.color, 0.08) : theme.palette.background.paper,
          transition: 'all 0.2s',
          position: 'relative',
          '&:hover': {
            borderColor: type.color,
            boxShadow: `0 8px 24px ${alpha(type.color, 0.2)}`,
            transform: 'translateY(-4px)',
          },
        }}
      >
        {selected && (
          <Box sx={{ position: 'absolute', top: -10, right: -10, bgcolor: type.color, borderRadius: '50%', p: 0.5 }}>
            <Check sx={{ fontSize: 14, color: 'white' }} />
          </Box>
        )}
        <CardContent sx={{ textAlign: 'center', p: 2.5 }}>
          <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, width: 56, height: 56, mx: 'auto', mb: 1.5 }}>
            {type.icon}
          </Avatar>
          <Typography variant="subtitle1" fontWeight={700}>{type.label}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{type.desc}</Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const RewardTypeCard = ({ type, selected, onSelect }: any) => {
  const theme = useTheme();
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Box
        onClick={() => onSelect(type.value)}
        sx={{
          cursor: 'pointer',
          p: 2,
          borderRadius: 3,
          border: `2px solid ${selected ? type.color : theme.palette.divider}`,
          bgcolor: selected ? alpha(type.color, 0.08) : 'transparent',
          textAlign: 'center',
          transition: 'all 0.2s',
          '&:hover': { borderColor: type.color, bgcolor: alpha(type.color, 0.04) },
        }}
      >
        <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, mx: 'auto', mb: 1, width: 48, height: 48 }}>
          {type.icon}
        </Avatar>
        <Typography variant="body2" fontWeight={700}>{type.label}</Typography>
        <Typography variant="caption" color="text.secondary">{type.desc}</Typography>
      </Box>
    </motion.div>
  );
};

// ─── Main Component ───────────────────────────────────────────────

export default function EditBenefitPolicyPage() {
  const theme = useTheme();
  const router = useRouter();
  const params = useParams();
  const policyId = params.id as string;
  
  const { getPolicyById, updatePolicy, loading: apiLoading } = useBenefitPolicy();
  
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // UI States
  const [showValidation, setShowValidation] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState<PolicyForm>({
    policyType: '',
    benefitType: '',
    policyName: '',
    description: '',
    validFrom: '',
    validTo: '',
    document: null,
    rewardType: '',
    disbursementAmount: '',
    scheduleMode: 'manual',
    scheduleType: 'one_time',
    triggerDay: null,
    triggerMonth: null,
    yearlyTrigger: 'birthday',
    oneTimeDate: '',
    notifyDaysBefore: 0,
    isActive: true,
  });

  const set = (key: keyof PolicyForm, value: any) => {
    setForm(f => ({ ...f, [key]: value }));
  };

  // Fetch policy data on mount
  useEffect(() => {
    if (policyId) {
      loadPolicy();
    }
  }, [policyId]);

  const loadPolicy = async () => {
    setLoading(true);
    try {
      const policy = await getPolicyById(policyId);
      
      // Map policy data to form
      setForm({
        policyType: policy.type || '',
        benefitType: policy.title?.replace(' Benefit', '') || '',
        policyName: policy.name || '',
        description: policy.description || '',
        validFrom: policy.validFrom ? new Date(policy.validFrom).toISOString().split('T')[0] : '',
        validTo: policy.validTo ? new Date(policy.validTo).toISOString().split('T')[0] : '',
        document: null,
        rewardType: policy.rewardType || 'points',
        disbursementAmount: policy.amount?.toString() || '',
        scheduleMode: policy.scheduleMode || 'manual',
        scheduleType: policy.scheduleType || 'one_time',
        triggerDay: policy.triggerDay || null,
        triggerMonth: policy.triggerMonth || null,
        yearlyTrigger: policy.yearlyTrigger || 'birthday',
        oneTimeDate: policy.oneTimeDate ? new Date(policy.oneTimeDate).toISOString().split('T')[0] : '',
        notifyDaysBefore: policy.notifyDaysBefore || 0,
        isActive: policy.status === 'active',
      });
      
    } catch (error: any) {
      console.error('Error loading policy:', error);
      setSnackbar({ open: true, message: error.message || 'Failed to load policy', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (!isStepValid(activeStep)) {
      setShowValidation(true);
      return;
    }
    setCompletedSteps(prev => new Set([...prev, activeStep]));
    setActiveStep(prev => prev + 1);
    setShowValidation(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleSubmit = async () => {
    if (!isStepValid(activeStep)) {
      setShowValidation(true);
      return;
    }

    setSubmitting(true);
    try {
      const submitData: CreatePolicyDTO = {
        name: form.policyName,
        title: form.benefitType || form.policyName,
        type: form.policyType,
        description: form.description,
        rewardType: form.rewardType as 'points' | 'cash' | 'voucher',
        amount: parseFloat(form.disbursementAmount) || 0,
        scheduleType: form.scheduleType,
        scheduleMode: form.scheduleMode,
        triggerDay: form.triggerDay,
        triggerMonth: form.triggerMonth,
        yearlyTrigger: form.yearlyTrigger,
        oneTimeDate: form.oneTimeDate,
        notifyDaysBefore: form.notifyDaysBefore,
        validFrom: form.validFrom ? new Date(form.validFrom) : new Date(),
        validTo: form.validTo ? new Date(form.validTo) : new Date('2099-12-31'),
        status: form.isActive ? 'active' : 'draft',
        autoDisburse: form.scheduleMode === 'automatic',
      };

      await updatePolicy(policyId, submitData);

      setSnackbar({
        open: true,
        message: 'Benefit policy updated successfully!',
        severity: 'success'
      });
      setTimeout(() => router.push('/dashboard/corporate/benefitPolicy'), 2000);
    } catch (error: any) {
      console.error('Update policy error:', error);
      setSnackbar({ open: true, message: error.message || 'Failed to update policy', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0: return !!form.policyType && !!form.policyName && !!form.benefitType;
      case 1: return !!form.rewardType && !!form.disbursementAmount && parseFloat(form.disbursementAmount) > 0;
      case 2: return true;
      default: return true;
    }
  };

  // ─── Step 1: Policy Identity ──────────────────────────────────────

  const renderStep1 = () => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Box>
        <Typography variant="h6" fontWeight={700} gutterBottom>Choose Policy Type</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Select the type of benefit policy you want to create</Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {POLICY_TYPES.map(type => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={type.value}>
              <PolicyTypeCard type={type} selected={form.policyType === type.value} onSelect={(v: string) => { set('policyType', v); set('benefitType', ''); }} />
            </Grid>
          ))}
        </Grid>

        {form.policyType && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>Benefit Type</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
              {(BENEFIT_TYPES[form.policyType] || []).map(bt => (
                <Chip key={bt} label={bt} onClick={() => set('benefitType', bt)} color={form.benefitType === bt ? 'primary' : 'default'} variant={form.benefitType === bt ? 'filled' : 'outlined'} sx={{ fontWeight: 500, cursor: 'pointer', py: 2.5 }} />
              ))}
            </Box>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Policy Name *" value={form.policyName} onChange={e => set('policyName', e.target.value)} fullWidth placeholder="e.g., Monthly Travel Allowance Q1 2026" helperText="Give this policy a clear, descriptive name" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Policy Description" value={form.description} onChange={e => set('description', e.target.value)} fullWidth multiline rows={2} placeholder="Brief description of what this policy covers..." />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  label="Valid From"
                  type="date"
                  value={form.validFrom}
                  onChange={e => set('validFrom', e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  label="Valid Until"
                  type="date"
                  value={form.validTo}
                  onChange={e => set('validTo', e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  helperText="Leave empty for indefinite"
                />
              </Grid>
            </Grid>
          </motion.div>
        )}
      </Box>
    </motion.div>
  );

  // ─── Step 2: Reward Setup ────────────────────────────────────────

  const renderStep2 = () => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Reward Configuration</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define what type of reward employees receive</Typography>

      <Typography variant="subtitle2" fontWeight={600} gutterBottom>Reward Type *</Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {REWARD_TYPES.map(type => (
          <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={type.value}>
            <RewardTypeCard type={type} selected={form.rewardType === type.value} onSelect={(v: string) => set('rewardType', v)} />
          </Grid>
        ))}
      </Grid>

      <TextField
        label="Amount *"
        value={form.disbursementAmount}
        onChange={e => set('disbursementAmount', e.target.value)}
        type="number"
        fullWidth
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: <InputAdornment position="start">{form.rewardType === 'points' || form.rewardType === 'coins' ? '⭐' : '₹'}</InputAdornment>,
        }}
        helperText="Enter the amount in points or currency"
      />

      <Alert severity="info" sx={{ mt: 2 }}>
        <Typography variant="body2">
          ⚡ This is a policy template. No money will be deducted now. You will select employees when disbursing from the policies list.
        </Typography>
      </Alert>
    </motion.div>
  );

  // ─── Step 3: Schedule (Trigger Setup) ────────────────────────────

  const renderStep3 = () => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Trigger Setup</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define when and how this benefit gets triggered.</Typography>

      {/* Mode Selection */}
      <div>
        <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 10 }}>Trigger Mode <span style={{ color: '#ef4444' }}>*</span></label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {SCHEDULE_MODES.map(m => (
            <div
              key={m.value}
              onClick={() => set('scheduleMode', m.value)}
              style={{
                padding: '14px 16px',
                border: `2px solid ${form.scheduleMode === m.value ? '#4f46e5' : '#e5e7eb'}`,
                borderRadius: 10,
                cursor: 'pointer',
                background: form.scheduleMode === m.value ? '#eef2ff' : '#fff',
                transition: 'all 0.15s'
              }}
            >
              <div style={{ fontSize: 20, marginBottom: 6 }}>{m.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: form.scheduleMode === m.value ? '#3730a3' : '#374151', marginBottom: 3 }}>{m.label}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Automatic options */}
      {form.scheduleMode === 'automatic' && (
        <div style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 10, background: '#fafafa', marginTop: 20 }}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 8 }}>Recurrence</label>
            <div style={{ display: 'grid', gap: 8 }}>
              {RECURRENCE_TYPES.map(rt => (
                <div
                  key={rt.value}
                  onClick={() => set('scheduleType', rt.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    border: `1.5px solid ${form.scheduleType === rt.value ? '#4f46e5' : '#e5e7eb'}`,
                    borderRadius: 8,
                    cursor: 'pointer',
                    background: form.scheduleType === rt.value ? '#eef2ff' : '#fff',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    border: `2px solid ${form.scheduleType === rt.value ? '#4f46e5' : '#d1d5db'}`,
                    background: form.scheduleType === rt.value ? '#4f46e5' : 'transparent',
                    flexShrink: 0
                  }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{rt.label}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>{rt.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly day picker */}
          {form.scheduleType === 'monthly' && (
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 8 }}>Trigger on day of every month <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                  <div
                    key={d}
                    onClick={() => set('triggerDay', d)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      border: `1.5px solid ${form.triggerDay === d ? '#4f46e5' : '#e5e7eb'}`,
                      background: form.triggerDay === d ? '#4f46e5' : '#fff',
                      color: form.triggerDay === d ? '#fff' : '#374151',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      cursor: 'pointer',
                      fontWeight: form.triggerDay === d ? 500 : 400
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
              {form.triggerDay && <p style={{ fontSize: 12, color: '#6b7280', marginTop: 8 }}>Employees will receive this benefit on the <strong>{form.triggerDay}{form.triggerDay === 1 ? 'st' : form.triggerDay === 2 ? 'nd' : form.triggerDay === 3 ? 'rd' : 'th'}</strong> of every month.</p>}
            </div>
          )}

          {/* Yearly date picker */}
          {form.scheduleType === 'yearly' && (
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 8 }}>Trigger based on <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { value: 'birthday', label: "Employee's Birthday", desc: 'Auto-detected from profile' },
                  { value: 'work_anniversary', label: 'Work Anniversary', desc: 'Based on joining date' },
                  { value: 'custom_date', label: 'Fixed Date Every Year', desc: 'e.g. company founding day' }
                ].map(o => (
                  <div
                    key={o.value}
                    onClick={() => set('yearlyTrigger', o.value)}
                    style={{
                      padding: '10px 12px',
                      border: `1.5px solid ${form.yearlyTrigger === o.value ? '#4f46e5' : '#e5e7eb'}`,
                      borderRadius: 8,
                      cursor: 'pointer',
                      background: form.yearlyTrigger === o.value ? '#eef2ff' : '#fff'
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 500, color: form.yearlyTrigger === o.value ? '#3730a3' : '#374151' }}>{o.label}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{o.desc}</div>
                  </div>
                ))}
              </div>
              {form.yearlyTrigger === 'custom_date' && (
                <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12, color: '#374151', display: 'block', marginBottom: 4 }}>Month</label>
                    <select
                      value={form.triggerMonth || ''}
                      onChange={e => set('triggerMonth', parseInt(e.target.value))}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 7, fontSize: 13 }}
                    >
                      <option value="">Select month</option>
                      {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#374151', display: 'block', marginBottom: 4 }}>Day</label>
                    <select
                      value={form.triggerDay || ''}
                      onChange={e => set('triggerDay', parseInt(e.target.value))}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 7, fontSize: 13 }}
                    >
                      <option value="">Select day</option>
                      {Array.from({ length: 28 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* One-time date */}
          {form.scheduleType === 'one_time' && (
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>Exact Trigger Date <span style={{ color: '#ef4444' }}>*</span></label>
              <input
                type="date"
                value={form.oneTimeDate}
                onChange={e => set('oneTimeDate', e.target.value)}
                style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          )}

          {/* Notify before */}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #e5e7eb' }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>Notify employees before trigger</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="number"
                min={0}
                max={30}
                value={form.notifyDaysBefore}
                onChange={e => set('notifyDaysBefore', parseInt(e.target.value) || 0)}
                style={{ width: 80, padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, outline: 'none', textAlign: 'center' }}
              />
              <span style={{ fontSize: 13, color: '#6b7280' }}>days before the trigger date</span>
              {form.notifyDaysBefore > 0 && <span style={{ background: '#ede9fe', color: '#6d28d9', fontSize: 11, padding: '2px 8px', borderRadius: 20 }}>🔔 Enabled</span>}
            </div>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>Set to 0 to disable advance notification.</p>
          </div>
        </div>
      )}

      {/* Manual note */}
      {form.scheduleMode === 'manual' && (
        <div style={{ padding: 14, background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 8, marginTop: 20 }}>
          <p style={{ margin: 0, fontSize: 13, color: '#92400e' }}>✋ <strong>Manual mode:</strong> You'll disburse this reward from the policies list whenever you choose. No automatic scheduling.</p>
        </div>
      )}
    </motion.div>
  );

  const STEP_RENDERERS = [renderStep1, renderStep2, renderStep3];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', position: 'sticky', top: 0, zIndex: 10 }}>
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Breadcrumbs separator={<KeyboardArrowRight fontSize="small" />} sx={{ mb: 1 }}>
                <MuiLink component="button" onClick={() => router.push('/dashboard')} underline="hover" color="inherit">Dashboard</MuiLink>
                <MuiLink component="button" onClick={() => router.push('/dashboard/corporate/benefitPolicy')} underline="hover" color="inherit">Benefits</MuiLink>
                <Typography color="text.primary" fontWeight={500}>Edit Policy</Typography>
              </Breadcrumbs>
              <Typography variant="h4" fontWeight={700}>Edit Benefit Policy</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Update your benefit policy configuration</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button variant="outlined" startIcon={<Preview />} onClick={() => setPreviewOpen(true)} sx={{ borderRadius: 2 }}>Preview</Button>
              <Button variant="outlined" color="error" onClick={() => router.push('/dashboard/corporate/benefitPolicy')} sx={{ borderRadius: 2 }}>Cancel</Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {STEPS.map((label, index) => (
            <Step key={label} completed={completedSteps.has(index)}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Paper elevation={0} sx={{ borderRadius: 4, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden', mb: 4 }}>
          <Box sx={{ p: 4 }}>
            <AnimatePresence mode="wait">{STEP_RENDERERS[activeStep]()}</AnimatePresence>
            {showValidation && !isStepValid(activeStep) && <Alert severity="warning" sx={{ mt: 3, borderRadius: 2 }}>Please fill in all required fields before proceeding.</Alert>}
          </Box>

          <Box sx={{ p: 3, bgcolor: alpha(theme.palette.primary.main, 0.02), borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0} sx={{ borderRadius: 2, px: 3 }}>Back</Button>
            <Typography variant="caption" color="text.secondary">Step {activeStep + 1} of {STEPS.length}</Typography>
            {activeStep === STEPS.length - 1 ? (
              <Button
                variant="contained"
                startIcon={submitting || apiLoading ? <CircularProgress size={20} /> : <Save />}
                onClick={handleSubmit}
                disabled={submitting || apiLoading}
                sx={{ borderRadius: 2, px: 4, py: 1, background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.success.dark})` }}
              >
                {submitting || apiLoading ? 'Updating...' : 'Update Policy'}
              </Button>
            ) : (
              <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ borderRadius: 2, px: 4 }}>Next</Button>
            )}
          </Box>
        </Paper>
      </Container>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Preview color="primary" />
            <Typography variant="h6" fontWeight={600}>Policy Preview</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            {[
              { label: 'Policy Type', value: POLICY_TYPES.find(p => p.value === form.policyType)?.label },
              { label: 'Benefit Type', value: form.benefitType },
              { label: 'Name', value: form.policyName },
              { label: 'Reward Type', value: REWARD_TYPES.find(r => r.value === form.rewardType)?.label },
              { label: 'Amount', value: `${form.disbursementAmount || '0'} ${form.rewardType === 'points' ? 'points' : '₹'}` },
              { label: 'Schedule Mode', value: form.scheduleMode === 'automatic' ? 'Automatic' : 'Manual' },
              { label: 'Status', value: form.isActive ? 'Active' : 'Inactive' },
            ].map(item => (
              <Grid size={{ xs: 6 }} key={item.label}>
                <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                <Typography variant="body2" fontWeight={600}>{item.value || '—'}</Typography>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}