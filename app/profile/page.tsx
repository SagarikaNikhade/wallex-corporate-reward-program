'use client';

import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  Link,
  Divider,
  InputAdornment,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Alert,
  Card,
  CardContent,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Business,
  Email,
  Phone,
  Language,
  LocationOn,
  Person,
  Lock,
  Verified,
  CheckCircle,
  ArrowForward,
  ArrowBack,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { StepIconProps } from '@mui/material/StepIcon';

const CustomStepIcon = (Icon: any) => (props: StepIconProps) => {
  return <Icon color={props.active || props.completed ? "primary" : "disabled"} />;
};

// Form validation schema
const corporateSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  registrationNumber: z.union([z.string(), z.literal(''), z.undefined()]),
  gstNumber: z.union([z.string(), z.literal(''), z.undefined()]),
  taxId: z.union([z.string(), z.literal(''), z.undefined()]),
  industry: z.string().min(1, 'Please select an industry'),
  employeeCount: z.string().min(1, 'Please select company size'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  website: z.union([z.string().url('Please enter a valid URL'), z.literal(''), z.undefined()]),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  postalCode: z.string().min(3, 'Postal code must be at least 3 characters'),
  country: z.string().min(1, 'Please select a country'),
  contactPerson: z.string().min(2, 'Contact person name must be at least 2 characters'),
  contactPersonTitle: z.string().min(2, 'Job title must be at least 2 characters'),
  contactPersonPhone: z.string().min(10, 'Phone number must be at least 10 digits'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  agreeTerms: z.boolean().refine((val) => val === true, 'You must agree to the terms'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type CorporateFormData = z.infer<typeof corporateSchema>;

const industries = [
  'Technology',
  'Finance',
  'Healthcare',
  'Retail',
  'Manufacturing',
  'Education',
  'Hospitality',
  'Construction',
  'Transportation',
  'Real Estate',
  'Consulting',
  'Other',
];

const employeeRanges = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

const steps = [
  { label: 'Company Details', icon: CustomStepIcon(Business) },
  { label: 'Contact Information', icon: CustomStepIcon(Email) },
  { label: 'Account Security', icon: CustomStepIcon(Lock) },
];

interface CorporateRegistrationFormProps {
  showSnackbar: (message: string, severity: 'success' | 'error') => void;
}

export default function CorporateRegistrationForm({ showSnackbar }: CorporateRegistrationFormProps) {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
  } = useForm<CorporateFormData>({
    resolver: zodResolver(corporateSchema),
    defaultValues: {
      companyName: '',
      registrationNumber: '',
      gstNumber: '',
      taxId: '',
      industry: '',
      employeeCount: '',
      email: '',
      phone: '',
      website: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      contactPerson: '',
      contactPersonTitle: '',
      contactPersonPhone: '',
      password: '',
      confirmPassword: '',
      agreeTerms: false,
    },
  });

  const handleNext = async () => {
    let fieldsToValidate: (keyof CorporateFormData)[] = [];

    if (activeStep === 0) {
      fieldsToValidate = ['companyName', 'industry', 'employeeCount'];
    } else if (activeStep === 1) {
      fieldsToValidate = [
        'email',
        'phone',
        'address',
        'city',
        'state',
        'postalCode',
        'country',
        'contactPerson',
        'contactPersonTitle',
        'contactPersonPhone',
      ];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const onSubmit = async (data: CorporateFormData) => {
    setLoading(true);
    try {
      const payload = {
        companyName: data.companyName,
        registrationNumber: data.registrationNumber || undefined,
        gstNumber: data.gstNumber || undefined,
        taxId: data.taxId || undefined,
        industry: data.industry,
        employeeCount: data.employeeCount,
        email: data.email,
        phone: data.phone,
        website: data.website || undefined,
        address: data.address,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        contactPerson: {
          name: data.contactPerson,
          title: data.contactPersonTitle,
          phone: data.contactPersonPhone,
        },
        password: data.password,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api_v1/corporate/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 400 && result.errors) {
          showSnackbar(`Validation failed: ${result.errors.join(', ')}`, 'error');
          return;
        }
        if (response.status === 409) {
          showSnackbar(result.message, 'error');
          return;
        }
        throw new Error(result.message || 'Registration failed');
      }

      showSnackbar('Registration successful! Please check your email to verify your account.', 'success');
      setTimeout(() => router.push('/login?type=corporate'), 2000);
    } catch (error: any) {
      showSnackbar(error.message || 'Registration failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const onError = (errors: any) => {
    console.log('Validation errors:', errors);
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: { xs: 2, sm: 3 } }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border: `1px solid ${theme.palette.divider}`,
            overflow: 'hidden',
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  mb: 1,
                }}
              >
                Create Corporate Account
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Join the leading reward program platform for businesses
              </Typography>
            </Box>

            {/* Stepper */}
            <Stepper
              activeStep={activeStep}
              sx={{
                mb: 5,
                '& .MuiStepLabel-root .Mui-completed': {
                  color: theme.palette.primary.main,
                },
                '& .MuiStepLabel-root .Mui-active': {
                  color: theme.palette.primary.main,
                },
              }}
            >
              {steps.map((step, index) => (
                <Step key={step.label}>
                    <StepLabel StepIconComponent={step.icon}>
                    <Typography variant="body2" fontWeight={activeStep === index ? 600 : 400}>
                      {step.label}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            <Box component="form" onSubmit={handleSubmit(onSubmit, onError)} noValidate>
              {/* Step 1: Company Details */}
              {activeStep === 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Business color="primary" />
                      Company Details
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12 }}>
                        <Controller
                          name="companyName"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Company Name *"
                              fullWidth
                              error={!!errors.companyName}
                              helperText={errors.companyName?.message}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Business color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="industry"
                          control={control}
                          render={({ field }) => (
                            <FormControl fullWidth error={!!errors.industry}>
                              <InputLabel>Industry *</InputLabel>
                              <Select {...field} label="Industry *">
                                {industries.map((industry) => (
                                  <MenuItem key={industry} value={industry}>
                                    {industry}
                                  </MenuItem>
                                ))}
                              </Select>
                              {errors.industry && (
                                <FormHelperText>{errors.industry.message}</FormHelperText>
                              )}
                            </FormControl>
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="employeeCount"
                          control={control}
                          render={({ field }) => (
                            <FormControl fullWidth error={!!errors.employeeCount}>
                              <InputLabel>Company Size *</InputLabel>
                              <Select {...field} label="Company Size *">
                                {employeeRanges.map((range) => (
                                  <MenuItem key={range} value={range}>
                                    {range} employees
                                  </MenuItem>
                                ))}
                              </Select>
                              {errors.employeeCount && (
                                <FormHelperText>{errors.employeeCount.message}</FormHelperText>
                              )}
                            </FormControl>
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="registrationNumber"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Registration Number"
                              fullWidth
                              error={!!errors.registrationNumber}
                              helperText={errors.registrationNumber?.message || 'Optional'}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="gstNumber"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="GST Number"
                              fullWidth
                              error={!!errors.gstNumber}
                              helperText={errors.gstNumber?.message || 'Optional'}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="taxId"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Tax ID / VAT Number"
                              fullWidth
                              error={!!errors.taxId}
                              helperText={errors.taxId?.message || 'Optional'}
                            />
                          )}
                        />
                      </Grid>
                    </Grid>

                    <Alert
                      severity="info"
                      sx={{
                        mt: 3,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                      }}
                    >
                      <Typography variant="body2">
                        <strong>Why we need this information?</strong> This helps us verify your business and provide
                        tailored reward solutions for your organization.
                      </Typography>
                    </Alert>
                  </Box>
                </motion.div>
              )}

              {/* Step 2: Contact Information */}
              {activeStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Email color="primary" />
                      Contact Information
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="email"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Business Email *"
                              type="email"
                              fullWidth
                              error={!!errors.email}
                              helperText={errors.email?.message}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Email color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="phone"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Phone Number *"
                              fullWidth
                              error={!!errors.phone}
                              helperText={errors.phone?.message}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Phone color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <Controller
                          name="website"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Website"
                              type="url"
                              fullWidth
                              error={!!errors.website}
                              helperText={errors.website?.message || 'Optional'}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Language color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <Controller
                          name="address"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Street Address *"
                              fullWidth
                              error={!!errors.address}
                              helperText={errors.address?.message}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <LocationOn color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="city"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="City *"
                              fullWidth
                              error={!!errors.city}
                              helperText={errors.city?.message}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="state"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="State *"
                              fullWidth
                              error={!!errors.state}
                              helperText={errors.state?.message}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="postalCode"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Postal Code *"
                              fullWidth
                              error={!!errors.postalCode}
                              helperText={errors.postalCode?.message}
                            />
                          )}
                        />
                      </Grid>

                       <Grid size={{ xs: 12 }}>
                        <Controller
                          name="country"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Country *"
                              fullWidth
                              error={!!errors.country}
                              helperText={errors.country?.message}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          gutterBottom
                          sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          <Person color="primary" />
                          Primary Contact Person
                        </Typography>
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="contactPerson"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Full Name *"
                              fullWidth
                              error={!!errors.contactPerson}
                              helperText={errors.contactPerson?.message}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Person color="action" />
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="contactPersonTitle"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Job Title *"
                              fullWidth
                              error={!!errors.contactPersonTitle}
                              helperText={errors.contactPersonTitle?.message}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                          name="contactPersonPhone"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Phone Number *"
                              fullWidth
                              error={!!errors.contactPersonPhone}
                              helperText={errors.contactPersonPhone?.message}
                            />
                          )}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </motion.div>
              )}

              {/* Step 3: Account Security */}
              {activeStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Lock color="primary" />
                      Account Security
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="password"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Password *"
                              type={showPassword ? 'text' : 'password'}
                              fullWidth
                              error={!!errors.password}
                              helperText={errors.password?.message || 'At least 8 characters with 1 uppercase and 1 number'}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <Lock color="action" />
                                    </InputAdornment>
                                  ),
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                      </IconButton>
                                    </InputAdornment>
                                  ),
                                },
                              }}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Controller
                          name="confirmPassword"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Confirm Password *"
                              type={showPassword ? 'text' : 'password'}
                              fullWidth
                              error={!!errors.confirmPassword}
                              helperText={errors.confirmPassword?.message}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <Divider sx={{ my: 2 }} />
                        <Controller
                          name="agreeTerms"
                          control={control}
                          render={({ field }) => (
                            <FormControl error={!!errors.agreeTerms}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={field.value}
                                    onChange={(e) => field.onChange(e.target.checked)}
                                    sx={{
                                      color: theme.palette.primary.main,
                                      '&.Mui-checked': {
                                        color: theme.palette.primary.main,
                                      },
                                    }}
                                  />
                                }
                                label={
                                  <Typography variant="body2">
                                    I agree to the{' '}
                                    <Link href="/terms" underline="hover" target="_blank" color="primary">
                                      Terms of Service
                                    </Link>{' '}
                                    and{' '}
                                    <Link href="/privacy" underline="hover" target="_blank" color="primary">
                                      Privacy Policy
                                    </Link>
                                  </Typography>
                                }
                              />
                              {errors.agreeTerms && (
                                <FormHelperText>{errors.agreeTerms.message}</FormHelperText>
                              )}
                            </FormControl>
                          )}
                        />
                      </Grid>
                    </Grid>

                    <Alert
                      severity="success"
                      sx={{
                        mt: 3,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.success.main, 0.1),
                      }}
                    >
                      <Typography variant="body2">
                        <strong>Secure Account!</strong> Your password is encrypted and your data is protected.
                      </Typography>
                    </Alert>
                  </Box>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  onClick={handleBack}
                  disabled={activeStep === 0}
                  variant="outlined"
                  startIcon={<ArrowBack />}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    '&:hover': {
                      transform: 'translateX(-2px)',
                    },
                    transition: 'transform 0.2s',
                  }}
                >
                  Back
                </Button>
                <Box>
                  {activeStep === steps.length - 1 ? (
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      size="large"
                      endIcon={!loading && <CheckCircle />}
                      sx={{
                        borderRadius: 2,
                        px: 4,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: theme.shadows[8],
                        },
                        transition: 'all 0.2s',
                      }}
                    >
                      {loading ? 'Registering...' : 'Complete Registration'}
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNext}
                      variant="contained"
                      type="button"
                      endIcon={<ArrowForward />}
                      sx={{
                        borderRadius: 2,
                        px: 4,
                        '&:hover': {
                          transform: 'translateX(2px)',
                        },
                        transition: 'transform 0.2s',
                      }}
                    >
                      Next
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}