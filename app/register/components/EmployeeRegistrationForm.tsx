// 'use client';

// import { useState } from 'react';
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
//   Alert,
//   Paper,
// } from '@mui/material';
// import {
//   Visibility,
//   VisibilityOff,
//   Person,
//   Email,
//   Phone,
//   Badge,
//   Business,
//   CalendarToday,
//   LocationOn,
//   Lock,
//   Key,
//   AttachMoney,
// } from '@mui/icons-material';
// import { useForm, Controller } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { useRouter } from 'next/navigation';

// // Form validation schema
// const employeeSchema = z.object({
//   companyCode: z.string().min(8, 'Company code must be at least 8 characters'),
//   firstName: z.string().min(2, 'First name must be at least 2 characters'),
//   lastName: z.string().min(2, 'Last name must be at least 2 characters'),
//   email: z.string().email('Please enter a valid email address'),
//   phone: z.string().min(10, 'Phone number must be at least 10 digits'),
//   employeeId: z.string().optional(),
//   department: z.string().optional(),
//   position: z.string().optional(),
//   ctc: z.string().optional(),
//   startDate: z.string().optional(),
//   address: z.string().min(5, 'Address must be at least 5 characters'),
//   city: z.string().min(2, 'City must be at least 2 characters'),
//   state: z.string().min(2, 'State must be at least 2 characters'),
//   postalCode: z.string().min(3, 'Postal code must be at least 3 characters'),
//   password: z.string().min(8, 'Password must be at least 8 characters')
//     .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
//     .regex(/[0-9]/, 'Password must contain at least one number'),
//   confirmPassword: z.string(),
//   agreeTerms: z.boolean().refine(val => val === true, 'You must agree to the terms'),
//   receiveUpdates: z.boolean().optional(),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ["confirmPassword"],
// });

// type EmployeeFormData = z.infer<typeof employeeSchema>;

// const departments = [
//   'Engineering',
//   'Product',
//   'Design',
//   'Marketing',
//   'Sales',
//   'Human Resources',
//   'Finance',
//   'Operations',
//   'Customer Support',
//   'Legal',
//   'Research & Development',
//   'Other',
// ];

// const steps = ['Company Verification', 'Personal Details', 'Account Security'];

// interface EmployeeRegistrationFormProps {
//   showSnackbar: (message: string, severity: 'success' | 'error') => void;
// }

// export default function EmployeeRegistrationForm({ showSnackbar }: EmployeeRegistrationFormProps) {
//   const [showPassword, setShowPassword] = useState(false);
//   const [activeStep, setActiveStep] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [companyVerified, setCompanyVerified] = useState(false);
//   const router = useRouter();

//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//     trigger,
//     watch,
//     setValue,
//   } = useForm<EmployeeFormData>({
//     resolver: zodResolver(employeeSchema),
//     defaultValues: {
//       companyCode: '',
//       firstName: '',
//       lastName: '',
//       email: '',
//       phone: '',
//       employeeId: '',
//       department: '',
//       ctc: '',
//       position: '',
//       startDate: '',
//       address: '',
//       city: '',
//       state: '',
//       postalCode: '',
//       password: '',
//       confirmPassword: '',
//       agreeTerms: false,
//       receiveUpdates: false,
//     },
//   });

//   const companyCode = watch('companyCode');

//   const verifyCompanyCode = async (code: string) => {
//     try {
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/verify-company-code`,
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ companyCode: code }),
//         }
//       );
//       setCompanyVerified(response.ok);
//     } catch {
//       setCompanyVerified(false);
//     }
//   };

//   const handleCompanyCodeChange = (value: string) => {
//     setValue('companyCode', value);
//     if (value.length >= 8) {
//       verifyCompanyCode(value);
//     } else {
//       setCompanyVerified(false);
//     }
//   };

//   const handleNext = async () => {
//     let fieldsToValidate: (keyof EmployeeFormData)[] = [];

//     if (activeStep === 0) {
//       fieldsToValidate = ['companyCode'];
//       if (!companyVerified) {
//         showSnackbar('Please enter a valid company code', 'error');
//         return;
//       }
//     } else if (activeStep === 1) {
//       fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'postalCode'];
//     }

//     const isValid = await trigger(fieldsToValidate);
//     if (isValid) {
//       setActiveStep((prev) => prev + 1);
//     }
//   };

//   const handleBack = () => {
//     setActiveStep((prev) => prev - 1);
//   };

//   const onSubmit = async (data: EmployeeFormData) => {
//     setLoading(true);
//     try {
//       const payload = {
//         // Company
//         companyCode: data.companyCode,

//         // Personal
//         firstName: data.firstName,
//         lastName: data.lastName,
//         email: data.email,
//         phone: data.phone,

//         // Professional — map form fields to backend schema
//         designation: data.position || 'Employee',   // backend requires designation
//         department: data.department || 'General',   // backend requires department
//         position: data.position || 'Employee',      // backend requires position
//         joiningDate: data.startDate || new Date().toISOString(),
//         workLocation: data.city,                    // backend requires workLocation

//         // Address — backend expects currentAddress object
//         currentAddress: {
//           street: data.address,
//           city: data.city,
//           state: data.state,
//           postalCode: data.postalCode,
//           country: 'India',
//         },

//         // Account
//         password: data.password,
//       };

//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/register`,
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(payload),
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         // Validation errors from backend
//         if (response.status === 400 && result.errors) {
//           showSnackbar(`Validation failed: ${result.errors.join(', ')}`, 'error');
//           return;
//         }
//         showSnackbar(result.message || 'Registration failed. Please try again.', 'error');
//         return;
//       }

//       showSnackbar('Registration successful! You can now log in.', 'success');
//       router.push('/login?type=employee');

//     } catch (error) {
//       showSnackbar('Network error. Please check your connection.', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
//       {/* Stepper */}
//       <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//         {steps.map((label) => (
//           <Step key={label}>
//             <StepLabel>{label}</StepLabel>
//           </Step>
//         ))}
//       </Stepper>

//       {/* Step 1: Company Verification */}
//       {activeStep === 0 && (
//         <Box>
//           <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Key color="primary" />
//             Company Verification
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12 }}>
//               <Controller
//                 name="companyCode"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Company Code *"
//                     fullWidth
//                     error={!!errors.companyCode}
//                     helperText={errors.companyCode?.message || 'Enter the unique code provided by your employer'}
//                     onChange={(e) => {
//                       field.onChange(e);
//                       handleCompanyCodeChange(e.target.value);
//                     }}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Key color="action" />
//                           </InputAdornment>
//                         ),
//                       },
//                     }}
//                   />
//                 )}
//               />
//             </Grid>

//             {companyCode && companyCode.length >= 8 && (
//               <Grid size={{ xs: 12 }}>
//                 <Alert severity={companyVerified ? "success" : "info"}>
//                   {companyVerified
//                     ? "✓ Company verified! You can proceed."
//                     : "Verifying company code..."}
//                 </Alert>
//               </Grid>
//             )}

//             <Grid size={{ xs: 12 }}>
//               <Paper
//                 variant="outlined"
//                 sx={{
//                   p: 2,
//                   bgcolor: 'background.default',
//                   borderRadius: 2,
//                 }}
//               >
//                 <Typography variant="body2" color="text.secondary">
//                   <strong>Don't have a company code?</strong> Ask your HR department or
//                   company administrator to provide you with the registration code.
//                   If your company isn't registered yet, they can{' '}
//                   <Link href="/register" underline="hover">
//                     register as a corporate partner
//                   </Link>
//                   .
//                 </Typography>
//               </Paper>
//             </Grid>
//           </Grid>
//         </Box>
//       )}

//       {/* Step 2: Personal Details */}
//       {activeStep === 1 && (
//         <Box>
//           <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Person color="primary" />
//             Personal Details
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="firstName"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="First Name *"
//                     fullWidth
//                     error={!!errors.firstName}
//                     helperText={errors.firstName?.message}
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

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="lastName"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Last Name *"
//                     fullWidth
//                     error={!!errors.lastName}
//                     helperText={errors.lastName?.message}
//                   />
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="email"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Email Address *"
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

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="employeeId"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Employee ID"
//                     fullWidth
//                     error={!!errors.employeeId}
//                     helperText={errors.employeeId?.message || 'Optional'}
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Badge color="action" />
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
//                 name="department"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControl fullWidth error={!!errors.department}>
//                     <InputLabel>Department</InputLabel>
//                     <Select {...field} label="Department">
//                       {departments.map((dept) => (
//                         <MenuItem key={dept} value={dept}>
//                           {dept}
//                         </MenuItem>
//                       ))}
//                     </Select>
//                     {errors.department && (
//                       <FormHelperText>{errors.department.message}</FormHelperText>
//                     )}
//                   </FormControl>
//                 )}
//               />
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="position"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Position / Job Title"
//                     fullWidth
//                     error={!!errors.position}
//                     helperText={errors.position?.message}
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

//             {/* CTC Field - Newly Added */}
//             <Grid size={{ xs: 12, md: 6 }}>
//               <Controller
//                 name="ctc"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="CTC (Cost to Company)"
//                     fullWidth
//                     error={!!errors.ctc}
//                     helperText={errors.ctc?.message || 'Annual salary (Optional)'}
//                     placeholder="e.g., $75,000 or ₹12,00,000"
//                     slotProps={{
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <AttachMoney color="action" />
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
//                 name="startDate"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     label="Start Date"
//                     type="date"
//                     fullWidth
//                     error={!!errors.startDate}
//                     helperText={errors.startDate?.message}
//                     slotProps={{
//                       inputLabel: { shrink: true },
//                       input: {
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <CalendarToday color="action" />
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
//                             <IconButton
//                               onClick={() => setShowPassword(!showPassword)}
//                               edge="end"
//                             >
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
//               <Controller
//                 name="receiveUpdates"
//                 control={control}
//                 render={({ field }) => (
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={field.value}
//                         onChange={(e) => field.onChange(e.target.checked)}
//                       />
//                     }
//                     label="I would like to receive updates about rewards and promotions"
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
//         <Button
//           onClick={handleBack}
//           disabled={activeStep === 0}
//           variant="outlined"
//         >
//           Back
//         </Button>
//         <Box>
//           {activeStep === steps.length - 1 ? (
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={loading}
//               size="large"
//             >
//               {loading ? 'Registering...' : 'Complete Registration'}
//             </Button>
//           ) : (
//             <Button
//               onClick={handleNext}
//               variant="contained"
//             >
//               Next
//             </Button>
//           )}
//         </Box>
//       </Box>
//     </Box>
//   );
// }




'use client';

import { useState } from 'react';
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
  Paper,
  Chip,
  Avatar,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Phone,
  Badge,
  Business,
  CalendarToday,
  LocationOn,
  Lock,
  Key,
  AttachMoney,
  Verified,
  CheckCircle,
  Error as ErrorIcon,
  Work,
  People,
  LocationCity,
  AccountBalance,
  Description,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

// Form validation schema
const employeeSchema = z.object({
  companyCode: z.string().min(8, 'Company code must be at least 8 characters'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  alternativePhone: z.string().optional(),
  employeeId: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female', 'other']).optional(),
  designation: z.string().min(2, 'Designation is required'),
  department: z.string().min(2, 'Department is required'),
  position: z.string().min(2, 'Position is required'),
  employeeType: z.enum(['permanent', 'contract', 'intern', 'temporary']).default('permanent'),
  experience: z.string().optional(),
  reportingManager: z.string().optional(),
  workLocation: z.string().min(2, 'Work location is required'),
  workMode: z.enum(['onsite', 'remote', 'hybrid']).default('onsite'),
  ctc: z.string().optional(),
  startDate: z.string().min(1, 'Start date is required'),
  skills: z.string().optional(),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  postalCode: z.string().min(3, 'Postal code must be at least 3 characters'),
  country: z.string().default('India'),
  bankAccountName: z.string().optional(),
  bankAccountNumber: z.string().optional(),
  bankName: z.string().optional(),
  ifscCode: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactRelationship: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  agreeTerms: z.boolean().refine(val => val === true, 'You must agree to the terms'),
  receiveUpdates: z.boolean().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

interface CompanyInfo {
  _id: string;
  companyName: string;
  industry: string;
  employeeCount: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  status: string;
}

const departments = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Human Resources',
  'Finance',
  'Operations',
  'Customer Support',
  'Legal',
  'Research & Development',
  'Other',
];

const steps = ['Company Verification', 'Personal Details', 'Professional Details', 'Account Security'];

interface EmployeeRegistrationFormProps {
  showSnackbar: (message: string, severity: 'success' | 'error') => void;
}

export default function EmployeeRegistrationForm({ showSnackbar }: EmployeeRegistrationFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [companyVerified, setCompanyVerified] = useState(false);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
    getValues,
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      companyCode: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      alternativePhone: '',
      employeeId: '',
      dateOfBirth: '',
      gender: undefined,
      designation: '',
      department: '',
      position: '',
      employeeType: 'permanent',
      experience: '',
      reportingManager: '',
      workLocation: '',
      workMode: 'onsite',
      ctc: '',
      startDate: '',
      skills: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
      bankAccountName: '',
      bankAccountNumber: '',
      bankName: '',
      ifscCode: '',
      emergencyContactName: '',
      emergencyContactRelationship: '',
      emergencyContactPhone: '',
      password: '',
      confirmPassword: '',
      agreeTerms: false,
      receiveUpdates: false,
    },
  });

  const companyCode = watch('companyCode');

  const verifyCompanyCode = async (code: string) => {
    if (code.length < 8) return;
    
    setVerifying(true);
    setVerificationError(null);
    
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/verify-company-code`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyCode: code }),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setCompanyVerified(true);
        setCompanyInfo(result.data);
        showSnackbar('Company verified successfully!', 'success');
      } else {
        setCompanyVerified(false);
        setCompanyInfo(null);
        setVerificationError(result.message || 'Invalid company code');
      }
    } catch (error) {
      setCompanyVerified(false);
      setCompanyInfo(null);
      setVerificationError('Failed to verify company code. Please try again.');
    } finally {
      setVerifying(false);
    }
  };

  const handleCompanyCodeChange = (value: string) => {
    setValue('companyCode', value);
    setCompanyVerified(false);
    setCompanyInfo(null);
    setVerificationError(null);
    if (value.length >= 8) {
      verifyCompanyCode(value);
    }
  };

  const handleNext = async () => {
    let fieldsToValidate: (keyof EmployeeFormData)[] = [];

    if (activeStep === 0) {
      fieldsToValidate = ['companyCode'];
      if (!companyVerified) {
        showSnackbar('Please enter a valid company code', 'error');
        return;
      }
    } else if (activeStep === 1) {
      fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'postalCode'];
    } else if (activeStep === 2) {
      fieldsToValidate = ['designation', 'department', 'position', 'workLocation', 'startDate'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const onSubmit = async (data: EmployeeFormData) => {
    setLoading(true);
    try {
      const payload = {
        // Company Information
        companyCode: data.companyCode,
        
        // Personal Information
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        alternativePhone: data.alternativePhone,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
        gender: data.gender,
        employeeId: data.employeeId,
        
        // Professional Information
        designation: data.designation,
        department: data.department,
        position: data.position,
        employeeType: data.employeeType,
        joiningDate: data.startDate ? new Date(data.startDate) : new Date(),
        experience: data.experience ? parseInt(data.experience) : undefined,
        reportingManager: data.reportingManager,
        workLocation: data.workLocation,
        workMode: data.workMode,
        
        // Skills
        skills: data.skills ? data.skills.split(',').map(s => s.trim()) : [],
        
        // Address
        currentAddress: {
          street: data.address,
          city: data.city,
          state: data.state,
          postalCode: data.postalCode,
          country: data.country || 'India',
        },
        
        // Banking Information
        bankAccount: data.bankAccountName && data.bankAccountNumber ? {
          accountName: data.bankAccountName,
          accountNumber: data.bankAccountNumber,
          bankName: data.bankName,
          ifscCode: data.ifscCode,
        } : undefined,
        
        // Emergency Contact
        emergencyContact: data.emergencyContactName ? {
          name: data.emergencyContactName,
          relationship: data.emergencyContactRelationship,
          phone: data.emergencyContactPhone,
        } : undefined,
        
        // Account
        password: data.password,
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/register`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 400 && result.errors) {
          showSnackbar(`Validation failed: ${result.errors.join(', ')}`, 'error');
          return;
        }
        showSnackbar(result.message || 'Registration failed. Please try again.', 'error');
        return;
      }

      showSnackbar('Registration successful! You can now log in.', 'success');
      router.push('/login?type=employee');

    } catch (error) {
      showSnackbar('Network error. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step 1: Company Verification */}
      {activeStep === 0 && (
        <Box>
          <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Key color="primary" />
            Company Verification
          </Typography>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Controller
                name="companyCode"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Company Code *"
                    fullWidth
                    error={!!errors.companyCode || !!verificationError}
                    helperText={errors.companyCode?.message || verificationError || 'Enter the unique code provided by your employer'}
                    onChange={(e) => {
                      field.onChange(e);
                      handleCompanyCodeChange(e.target.value);
                    }}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Key color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: verifying && (
                          <InputAdornment position="end">
                            <CircularProgress size={20} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                )}
              />
            </Grid>

            {/* Company Verification Result */}
            {companyCode && companyCode.length >= 8 && !verifying && (
              <Grid size={{ xs: 12 }}>
                {companyVerified && companyInfo ? (
                  <Card variant="outlined" sx={{ bgcolor: 'success.light', borderColor: 'success.main' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Avatar sx={{ bgcolor: 'success.main' }}>
                          <CheckCircle />
                        </Avatar>
                        <Typography variant="h6" color="success.main">
                          Company Verified!
                        </Typography>
                      </Box>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Typography variant="body2" color="text.secondary">Company Name</Typography>
                          <Typography variant="body1" fontWeight="500">{companyInfo.companyName}</Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Typography variant="body2" color="text.secondary">Industry</Typography>
                          <Typography variant="body1">{companyInfo.industry}</Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Typography variant="body2" color="text.secondary">Company Size</Typography>
                          <Typography variant="body1">{companyInfo.employeeCount} employees</Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Typography variant="body2" color="text.secondary">Location</Typography>
                          <Typography variant="body1">{companyInfo.city}, {companyInfo.state}</Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                ) : verificationError && (
                  <Alert severity="error" icon={<ErrorIcon />}>
                    {verificationError}
                  </Alert>
                )}
              </Grid>
            )}

            <Grid size={{ xs: 12 }}>
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  bgcolor: 'background.default',
                  borderRadius: 2,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  <strong>Don't have a company code?</strong> Ask your HR department or
                  company administrator to provide you with the registration code.
                  If your company isn't registered yet, they can{' '}
                  <Link href="/register" underline="hover">
                    register as a corporate partner
                  </Link>
                  .
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Step 2: Personal Details */}
      {activeStep === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person color="primary" />
            Personal Details
          </Typography>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="First Name *"
                    fullWidth
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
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

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Last Name *"
                    fullWidth
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Email Address *"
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

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="alternativePhone"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Alternative Phone"
                    fullWidth
                    error={!!errors.alternativePhone}
                    helperText="Optional"
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="dateOfBirth"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Date of Birth"
                    type="date"
                    fullWidth
                    error={!!errors.dateOfBirth}
                    helperText={errors.dateOfBirth?.message || "Optional"}
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.gender}>
                    <InputLabel>Gender</InputLabel>
                    <Select {...field} label="Gender">
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                    <FormHelperText>Optional</FormHelperText>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Employee ID"
                    fullWidth
                    error={!!errors.employeeId}
                    helperText=""
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Badge color="action" />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                )}
              />
            </Grid>

            {/* Address Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
                Address Details
              </Typography>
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

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Country"
                    fullWidth
                    disabled
                    helperText="Auto-filled based on company location"
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Step 3: Professional Details */}
      {activeStep === 2 && (
        <Box>
          <Typography variant="h6" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Work color="primary" />
            Professional Details
          </Typography>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="designation"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Designation *"
                    fullWidth
                    error={!!errors.designation}
                    helperText={errors.designation?.message || "e.g., Software Engineer, Team Lead"}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Work color="action" />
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
                name="department"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.department}>
                    <InputLabel>Department *</InputLabel>
                    <Select {...field} label="Department *">
                      {departments.map((dept) => (
                        <MenuItem key={dept} value={dept}>
                          {dept}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.department && (
                      <FormHelperText>{errors.department.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="position"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Position / Job Title *"
                    fullWidth
                    error={!!errors.position}
                    helperText={errors.position?.message}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="employeeType"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.employeeType}>
                    <InputLabel>Employment Type</InputLabel>
                    <Select {...field} label="Employment Type">
                      <MenuItem value="permanent">Permanent</MenuItem>
                      <MenuItem value="contract">Contract</MenuItem>
                      <MenuItem value="intern">Intern</MenuItem>
                      <MenuItem value="temporary">Temporary</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="workLocation"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Work Location *"
                    fullWidth
                    error={!!errors.workLocation}
                    helperText={errors.workLocation?.message || "City or office location"}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationCity color="action" />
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
                name="workMode"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.workMode}>
                    <InputLabel>Work Mode</InputLabel>
                    <Select {...field} label="Work Mode">
                      <MenuItem value="onsite">Onsite</MenuItem>
                      <MenuItem value="remote">Remote</MenuItem>
                      <MenuItem value="hybrid">Hybrid</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Start Date *"
                    type="date"
                    fullWidth
                    error={!!errors.startDate}
                    helperText={errors.startDate?.message}
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="experience"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Years of Experience"
                    type="number"
                    fullWidth
                    error={!!errors.experience}
                    helperText="Optional"
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="reportingManager"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Reporting Manager"
                    fullWidth
                    error={!!errors.reportingManager}
                    helperText="Optional"
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="ctc"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="CTC (Cost to Company)"
                    fullWidth
                    error={!!errors.ctc}
                    helperText="Optional - Annual salary"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <AttachMoney color="action" />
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
                name="skills"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Skills"
                    fullWidth
                    error={!!errors.skills}
                    helperText="Enter skills separated by commas (e.g., React, Node.js, Python)"
                    placeholder="React, Node.js, TypeScript, MongoDB"
                  />
                )}
              />
            </Grid>

            {/* Banking Details Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
                Banking Details (Optional)
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="bankAccountName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Account Holder Name"
                    fullWidth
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

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="bankAccountNumber"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Account Number"
                    fullWidth
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <AccountBalance color="action" />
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
                name="bankName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Bank Name"
                    fullWidth
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="ifscCode"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="IFSC Code"
                    fullWidth
                    placeholder="e.g., SBIN0001234"
                  />
                )}
              />
            </Grid>

            {/* Emergency Contact Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
                Emergency Contact (Optional)
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Controller
                name="emergencyContactName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Contact Name"
                    fullWidth
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Controller
                name="emergencyContactRelationship"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Relationship"
                    fullWidth
                    placeholder="e.g., Spouse, Parent"
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Controller
                name="emergencyContactPhone"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Phone Number"
                    fullWidth
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Step 4: Account Security */}
      {activeStep === 3 && (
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
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                            >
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
              <Controller
                name="receiveUpdates"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                      />
                    }
                    label="I would like to receive updates about rewards and promotions"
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
          disabled={activeStep === 0}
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
            >
              {loading ? 'Registering...' : 'Complete Registration'}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              variant="contained"
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}