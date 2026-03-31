// 'use client';

// import React, { useState } from 'react';
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Grid,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   FormHelperText,
//   FormControlLabel,
//   Checkbox,
//   Link,
//   Divider,
//   InputAdornment,
//   IconButton,
//   Stepper,
//   Step,
//   StepLabel,
// } from '@mui/material';
// import {
//   Visibility,
//   VisibilityOff,
//   Business,
//   Email,
//   Phone,
//   Language,
//   LocationOn,
//   Person,
//   Lock,
// } from '@mui/icons-material';
// import { useForm, Controller } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { useRouter } from 'next/navigation';

// // Form validation schema
// const corporateSchema = z.object({
//   companyName: z.string().min(2, 'Company name must be at least 2 characters'),
//   registrationNumber: z.union([z.string(), z.literal(''), z.undefined()]),
//   gstNumber: z.union([z.string(), z.literal(''), z.undefined()]),
//   taxId: z.union([z.string(), z.literal(''), z.undefined()]),
//   industry: z.string().min(1, 'Please select an industry'),
//   employeeCount: z.string().min(1, 'Please select company size'),
//   email: z.string().email('Please enter a valid email address'),
//   phone: z.string().min(10, 'Phone number must be at least 10 digits'),
//   website: z.union([z.string().url('Please enter a valid URL'), z.literal(''), z.undefined()]),
//   address: z.string().min(5, 'Address must be at least 5 characters'),
//   city: z.string().min(2, 'City must be at least 2 characters'),
//   state: z.string().min(2, 'State must be at least 2 characters'),
//   postalCode: z.string().min(3, 'Postal code must be at least 3 characters'),
//   country: z.string().min(1, 'Please select a country'),
//   contactPerson: z.string().min(2, 'Contact person name must be at least 2 characters'),
//   contactPersonTitle: z.string().min(2, 'Job title must be at least 2 characters'),
//   contactPersonPhone: z.string().min(10, 'Phone number must be at least 10 digits'),
//   password: z
//     .string()
//     .min(8, 'Password must be at least 8 characters')
//     .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
//     .regex(/[0-9]/, 'Password must contain at least one number'),
//   confirmPassword: z.string(),
//   agreeTerms: z.boolean().refine((val) => val === true, 'You must agree to the terms'),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ['confirmPassword'],
// });

// type CorporateFormData = z.infer<typeof corporateSchema>;

// const industries = [
//   'Technology',
//   'Finance',
//   'Healthcare',
//   'Retail',
//   'Manufacturing',
//   'Education',
//   'Hospitality',
//   'Construction',
//   'Transportation',
//   'Real Estate',
//   'Consulting',
//   'Other',
// ];

// const employeeRanges = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

// const countries = [
//   'United States',
//   'Canada',
//   'United Kingdom',
//   'Australia',
//   'Germany',
//   'France',
//   'Japan',
//   'Singapore',
//   'India',
//   'Other',
// ];

// const steps = ['Company Details', 'Contact Information', 'Account Security'];

// interface CorporateRegistrationFormProps {
//   showSnackbar: (message: string, severity: 'success' | 'error') => void;
// }

// export default function CorporateRegistrationForm({ showSnackbar }: CorporateRegistrationFormProps) {
//   const [showPassword, setShowPassword] = useState(false);
//   const [activeStep, setActiveStep] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//     trigger,
//   } = useForm<CorporateFormData>({
//     resolver: zodResolver(corporateSchema),
//     defaultValues: {
//       companyName: '',
//       registrationNumber: '',
//       gstNumber: '',
//       taxId: '',
//       industry: '',
//       employeeCount: '',
//       email: '',
//       phone: '',
//       website: '',
//       address: '',
//       city: '',
//       state: '',
//       postalCode: '',
//       country: '',
//       contactPerson: '',
//       contactPersonTitle: '',
//       contactPersonPhone: '',
//       password: '',
//       confirmPassword: '',
//       agreeTerms: false,
//     },
//   });

//   const handleNext = async () => {
//     let fieldsToValidate: (keyof CorporateFormData)[] = [];

//     if (activeStep === 0) {
//       fieldsToValidate = ['companyName', 'industry', 'employeeCount'];
//     } else if (activeStep === 1) {
//       fieldsToValidate = [
//         'email',
//         'phone',
//         'address',
//         'city',
//         'state',
//         'postalCode',
//         'country',
//         'contactPerson',
//         'contactPersonTitle',
//         'contactPersonPhone',
//       ];
//     }

//     const isValid = await trigger(fieldsToValidate);
//     if (isValid) {
//       setActiveStep((prev) => prev + 1);
//     }
//   };

//   const handleBack = () => {
//     setActiveStep((prev) => prev - 1);
//   };

//   const onSubmit = async (data: CorporateFormData) => {
//     setLoading(true);
//     try {
//       const payload = {
//         companyName: data.companyName,
//         registrationNumber: data.registrationNumber || undefined,
//         gstNumber: data.gstNumber || undefined,
//         taxId: data.taxId || undefined,
//         industry: data.industry,
//         employeeCount: data.employeeCount,
//         email: data.email,
//         phone: data.phone,
//         website: data.website || undefined,
//         address: data.address,
//         city: data.city,
//         state: data.state,
//         postalCode: data.postalCode,
//         country: data.country,
//         contactPerson: {
//           name: data.contactPerson,
//           title: data.contactPersonTitle,
//           phone: data.contactPersonPhone,
//         },
//         password: data.password,
//       };

//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/corporate/register`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         // Handle validation errors from backend
//         if (response.status === 400 && result.errors) {
//           showSnackbar(`Validation failed: ${result.errors.join(', ')}`, 'error');
//           return;
//         }
//         // Handle duplicate email
//         if (response.status === 409) {
//           showSnackbar(result.message, 'error');
//           return;
//         }
//         throw new Error(result.message || 'Registration failed');
//       }

//       showSnackbar('Registration successful! Please check your email to verify your account.', 'success');
//       router.push('/login?type=corporate');

//     } catch (error: any) {
//       showSnackbar(error.message || 'Registration failed. Please try again.', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const onError = (errors: any) => {
//     console.log('Validation errors:', errors);
//   };

//   return (
//     <Box component="form" onSubmit={handleSubmit(onSubmit, onError)} noValidate>
//       {/* Stepper */}
//       <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//         {steps.map((label) => (
//           <Step key={label}>
//             <StepLabel>{label}</StepLabel>
//           </Step>
//         ))}
//       </Stepper>

//       {/* Step 1: Company Details */}
//       {activeStep === 0 && (
//         <Box>
//           <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Business color="primary" />
//             Company Details
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12 }}>
//               <Controller
//                 name="companyName"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Company Name *"
//                     fullWidth
//                     error={!!errors.companyName}
//                     helperText={errors.companyName?.message}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Business color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="industry"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControl fullWidth error={!!errors.industry}>
//                     <InputLabel>Industry *</InputLabel>
//                     <Select {...field} label="Industry *">
//                       {industries.map((industry) => (
//                         <MenuItem key={industry} value={industry}>
//                           {industry}
//                         </MenuItem>
//                       ))}
//                     </Select>
//                     {errors.industry && (
//                       <FormHelperText>{errors.industry.message}</FormHelperText>
//                     )}
//                   </FormControl>
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="employeeCount"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControl fullWidth error={!!errors.employeeCount}>
//                     <InputLabel>Company Size *</InputLabel>
//                     <Select {...field} label="Company Size *">
//                       {employeeRanges.map((range) => (
//                         <MenuItem key={range} value={range}>
//                           {range} employees
//                         </MenuItem>
//                       ))}
//                     </Select>
//                     {errors.employeeCount && (
//                       <FormHelperText>{errors.employeeCount.message}</FormHelperText>
//                     )}
//                   </FormControl>
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="registrationNumber"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Registration Number"
//                     fullWidth
//                     error={!!errors.registrationNumber}
//                     helperText={errors.registrationNumber?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="gstNumber"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="GST Number"
//                     fullWidth
//                     error={!!errors.gstNumber}
//                     helperText={errors.gstNumber?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="taxId"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Tax ID / VAT Number"
//                     fullWidth
//                     error={!!errors.taxId}
//                     helperText={errors.taxId?.message}
//                   />
//                 )}
//               />
//             </Grid>
//           </Grid>
//         </Box>
//       )}

//       {/* Step 2: Contact Information */}
//       {activeStep === 1 && (
//         <Box>
//           <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Email color="primary" />
//             Contact Information
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="email"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Business Email *"
//                     type="email"
//                     fullWidth
//                     error={!!errors.email}
//                     helperText={errors.email?.message}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Email color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="phone"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Phone Number *"
//                     fullWidth
//                     error={!!errors.phone}
//                     helperText={errors.phone?.message}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Phone color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//               <Controller
//                 name="website"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Website"
//                     type="url"
//                     fullWidth
//                     error={!!errors.website}
//                     helperText={errors.website?.message || 'Optional'}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Language color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//               <Controller
//                 name="address"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Street Address *"
//                     fullWidth
//                     error={!!errors.address}
//                     helperText={errors.address?.message}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <LocationOn color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="city"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="City *"
//                     fullWidth
//                     error={!!errors.city}
//                     helperText={errors.city?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="state"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="State *"
//                     fullWidth
//                     error={!!errors.state}
//                     helperText={errors.state?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="postalCode"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Postal Code *"
//                     fullWidth
//                     error={!!errors.postalCode}
//                     helperText={errors.postalCode?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//               <Controller
//                 name="country"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControl fullWidth error={!!errors.country}>
//                     <InputLabel>Country *</InputLabel>
//                     <Select {...field} label="Country *">
//                       {countries.map((country) => (
//                         <MenuItem key={country} value={country}>
//                           {country}
//                         </MenuItem>
//                       ))}
//                     </Select>
//                     {errors.country && (
//                       <FormHelperText>{errors.country.message}</FormHelperText>
//                     )}
//                   </FormControl>
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//               <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
//                 Primary Contact Person
//               </Typography>
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="contactPerson"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Full Name *"
//                     fullWidth
//                     error={!!errors.contactPerson}
//                     helperText={errors.contactPerson?.message}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Person color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="contactPersonTitle"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Job Title *"
//                     fullWidth
//                     error={!!errors.contactPersonTitle}
//                     helperText={errors.contactPersonTitle?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 4 }}>
//               <Controller
//                 name="contactPersonPhone"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Phone Number *"
//                     fullWidth
//                     error={!!errors.contactPersonPhone}
//                     helperText={errors.contactPersonPhone?.message}
//                   />
//                 )}
//               />
//             </Grid>
//           </Grid>
//         </Box>
//       )}

//       {/* Step 3: Account Security */}
//       {activeStep === 2 && (
//         <Box>
//           <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Lock color="primary" />
//             Account Security
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="password"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Password *"
//                     type={showPassword ? 'text' : 'password'}
//                     fullWidth
//                     error={!!errors.password}
//                     helperText={errors.password?.message || 'At least 8 characters with 1 uppercase and 1 number'}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Lock color="action" />
//                           </InputAdornment>
//                         ),
//                         endAdornment: (
//                           <InputAdornment position="end">
//                             <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
//                               {showPassword ? <VisibilityOff /> : <Visibility />}
//                             </IconButton>
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="confirmPassword"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Confirm Password *"
//                     type={showPassword ? 'text' : 'password'}
//                     fullWidth
//                     error={!!errors.confirmPassword}
//                     helperText={errors.confirmPassword?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//               <Divider sx={{ my: 2 }} />
//               <Controller
//                 name="agreeTerms"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControl error={!!errors.agreeTerms}>
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={field.value}
//                           onChange={(e) => field.onChange(e.target.checked)}
//                         />
//                       }
//                       label={
//                         <Typography variant="body2">
//                           I agree to the{' '}
//                           <Link href="/terms" underline="hover" target="_blank">
//                             Terms of Service
//                           </Link>{' '}
//                           and{' '}
//                           <Link href="/privacy" underline="hover" target="_blank">
//                             Privacy Policy
//                           </Link>
//                         </Typography>
//                       }
//                     />
//                     {errors.agreeTerms && (
//                       <FormHelperText>{errors.agreeTerms.message}</FormHelperText>
//                     )}
//                   </FormControl>
//                 )}
//               />
//             </Grid>
//           </Grid>
//         </Box>
//       )}

//       {/* Navigation Buttons */}
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
//         <Button onClick={handleBack} disabled={activeStep === 0} variant="outlined">
//           Back
//         </Button>
//         <Box>
//           {activeStep === steps.length - 1 ? (
//             <Button type="submit" variant="contained" disabled={loading} size="large">
//               {loading ? 'Registering...' : 'Complete Registration'}
//             </Button>
//           ) : (
//             <Button onClick={handleNext} variant="contained" type="button">
//               Next
//             </Button>
//           )}
//         </Box>
//       </Box>
//     </Box>
//   );
// }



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
  Alert,
  CircularProgress,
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
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useCorporateRegistration } from '@/app/hooks/useCorporateRegistration';

// Form validation schema (same as yours)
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

const countries = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'Singapore',
  'India',
  'Other',
];

const steps = ['Company Details', 'Contact Information', 'Account Security'];

interface CorporateRegistrationFormProps {
  showSnackbar: (message: string, severity: 'success' | 'error') => void;
}

export default function CorporateRegistrationForm({ showSnackbar }: CorporateRegistrationFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const { register, loading } = useCorporateRegistration();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    setError: setFormError,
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
    try {
      // Format payload to match backend expectation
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
          email: data.email, // Use same email for contact person
        },
        password: data.password,
      };

      await register(payload);

      // Show success message
      showSnackbar(
        'Registration successful! Please check your email to verify your account.',
        'success'
      );

      // Redirect to login page after 2 seconds
      setTimeout(() => {
        router.push('/login?type=corporate&email=' + encodeURIComponent(data.email));
      }, 2000);

    } catch (error: any) {
      // Handle specific error cases
      if (error.message.includes('already exists')) {
        showSnackbar(
          'An account with this email already exists. Please login instead.',
          'error'
        );
        // Optionally redirect to login
        setTimeout(() => {
          router.push('/login?type=corporate');
        }, 2000);
      } else {
        showSnackbar(error.message || 'Registration failed. Please try again.', 'error');
      }
    }
  };

  const onError = (errors: any) => {
    console.log('Validation errors:', errors);
    // Get the first error message safely
    const firstErrorKey = Object.keys(errors)[0];
    const firstError = firstErrorKey ? errors[firstErrorKey] : null;

    if (firstError && firstError.message) {
      showSnackbar(firstError.message as string, 'error');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit, onError)} noValidate>
      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step 1: Company Details */}
      {activeStep === 0 && (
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
                    disabled={loading}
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
                  <FormControl fullWidth error={!!errors.industry} disabled={loading}>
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
                  <FormControl fullWidth error={!!errors.employeeCount} disabled={loading}>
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
                    helperText={errors.registrationNumber?.message}
                    disabled={loading}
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
                    helperText={errors.gstNumber?.message}
                    disabled={loading}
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
                    helperText={errors.taxId?.message}
                    disabled={loading}
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Step 2: Contact Information - Keep your existing code */}
      {/* Step 2: Contact Information */}
      {activeStep === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Email color="primary" />
            Contact Information
          </Typography>

          <Grid container spacing={3}>
            {/* Email and Phone */}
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
                    disabled={loading}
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
                    disabled={loading}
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

            {/* Website */}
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
                    disabled={loading}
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

            {/* Address */}
            <Grid size={{ xs: 12 }}>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Street Address *"
                    fullWidth
                    multiline
                    rows={2}
                    error={!!errors.address}
                    helperText={errors.address?.message}
                    disabled={loading}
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

            {/* City, State, Postal Code */}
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
                    disabled={loading}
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
                    disabled={loading}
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
                    disabled={loading}
                  />
                )}
              />
            </Grid>

            {/* Country */}
            <Grid size={{ xs: 12 }}>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.country} disabled={loading}>
                    <InputLabel>Country *</InputLabel>
                    <Select {...field} label="Country *">
                      {countries.map((country) => (
                        <MenuItem key={country} value={country}>
                          {country}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.country && (
                      <FormHelperText>{errors.country.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Contact Person Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" gutterBottom sx={{ mt: 2, fontWeight: 600 }}>
                Primary Contact Person
              </Typography>
              <Divider sx={{ mb: 2 }} />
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
                    disabled={loading}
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
                    disabled={loading}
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
                    disabled={loading}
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
          </Grid>
        </Box>
      )}

      {/* Step 3: Account Security - Add disabled={loading} to all inputs */}
      {activeStep === 2 && (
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
                    disabled={loading}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={loading}>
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
                    disabled={loading}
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
                          disabled={loading}
                        />
                      }
                      label={
                        <Typography variant="body2">
                          I agree to the{' '}
                          <Link href="/terms" underline="hover" target="_blank">
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link href="/privacy" underline="hover" target="_blank">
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
        </Box>
      )}

      {/* Navigation Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button
          onClick={handleBack}
          disabled={activeStep === 0 || loading}
          variant="outlined"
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
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? 'Registering...' : 'Complete Registration'}
            </Button>
          ) : (
            <Button onClick={handleNext} variant="contained" type="button" disabled={loading}>
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}