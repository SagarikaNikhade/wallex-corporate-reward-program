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
  InputAdornment,
  Paper,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Business,
  CalendarToday,
  LocationOn,
  Badge,
  Work,
  VpnKey,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

const addEmployeeSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  designation: z.string().min(2, 'Designation is required'),
  department: z.string().min(1, 'Please select a department'),
  position: z.string().min(2, 'Position is required'),
  employeeId: z.string()
    .min(1, 'Employee ID is required')
    .max(50, 'Employee ID cannot exceed 50 characters'),
  employeeType: z.enum(['permanent', 'contract', 'intern', 'temporary']),
  joiningDate: z.string().min(1, 'Joining date is required'),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female', 'other']).optional(),
  workLocation: z.string().min(2, 'Work location is required'),
  workMode: z.enum(['onsite', 'remote', 'hybrid']).optional(),
  reportingManager: z.string().optional(),
  experience: z.string().optional(),
  // Address
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

type AddEmployeeFormData = z.infer<typeof addEmployeeSchema>;

const departments = [
  'Engineering', 'Product', 'Design', 'Marketing',
  'Sales', 'Human Resources', 'Finance', 'Operations',
  'Customer Support', 'Legal', 'Research & Development', 'Other',
];

export default function AddEmployeePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddEmployeeFormData>({
    resolver: zodResolver(addEmployeeSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      designation: '',
      department: '',
      position: '',
      employeeId: '',
      employeeType: 'permanent',
      joiningDate: '',
      dateOfBirth: '',
      workLocation: '',
      workMode: 'onsite',
      reportingManager: '',
      experience: '',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    },
  });

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const onSubmit = async (data: AddEmployeeFormData) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        designation: data.designation,
        department: data.department,
        position: data.position,
        employeeId: data.employeeId, // ✅ employeeId is now properly included
        employeeType: data.employeeType,
        joiningDate: data.joiningDate,
        dateOfBirth: data.dateOfBirth || undefined,
        gender: data.gender || undefined,
        workLocation: data.workLocation,
        workMode: data.workMode,
        reportingManager: data.reportingManager || undefined,
        experience: data.experience ? Number(data.experience) : undefined,
        // ✅ Only send address if at least street is filled
        ...(data.street && {
          currentAddress: {
            street: data.street,
            city: data.city || '',
            state: data.state || '',
            postalCode: data.postalCode || '',
            country: data.country || 'India',
          },
        }),
      };

      console.log('Sending payload:', payload); // Debug log

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        if (response.status === 400 && result.errors) {
          showSnackbar(`Validation failed: ${result.errors.join(', ')}`, 'error');
          return;
        }
        showSnackbar(result.message || 'Failed to add employee.', 'error');
        return;
      }

      showSnackbar(
        `Employee ${data.firstName} ${data.lastName} (ID: ${data.employeeId}) added successfully!`,
        'success'
      );
      reset();
      // Redirect to employees list after short delay
      setTimeout(() => router.push('/dashboard/corporate/employee'), 1500);

    } catch (error) {
      console.error('Error adding employee:', error);
      showSnackbar('Network error. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Add Employee
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Fill in the details below. A temporary password will be emailed to the employee.
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>

        {/* ── Personal Information ───────────────────────── */}
        <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person color="primary" fontSize="small" /> Personal Information
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="firstName" control={control} render={({ field }) => (
                <TextField {...field} label="First Name *" fullWidth
                  error={!!errors.firstName} helperText={errors.firstName?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Person color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="lastName" control={control} render={({ field }) => (
                <TextField {...field} label="Last Name *" fullWidth
                  error={!!errors.lastName} helperText={errors.lastName?.message}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="email" control={control} render={({ field }) => (
                <TextField {...field} label="Corporate Email *" type="email" fullWidth
                  error={!!errors.email} helperText={errors.email?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Email color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="phone" control={control} render={({ field }) => (
                <TextField {...field} label="Phone Number *" fullWidth
                  error={!!errors.phone} helperText={errors.phone?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Phone color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="dateOfBirth" control={control} render={({ field }) => (
                <TextField {...field} label="Date of Birth" type="date" fullWidth
                  error={!!errors.dateOfBirth} helperText={errors.dateOfBirth?.message}
                  slotProps={{ inputLabel: { shrink: true }, input: { startAdornment: <InputAdornment position="start"><CalendarToday color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="gender" control={control} render={({ field }) => (
                <FormControl fullWidth error={!!errors.gender}>
                  <InputLabel>Gender</InputLabel>
                  <Select {...field} label="Gender">
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                  {errors.gender && <FormHelperText>{errors.gender.message}</FormHelperText>}
                </FormControl>
              )} />
            </Grid>
          </Grid>
        </Paper>

        {/* ── Professional Information ───────────────────── */}
        <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Work color="primary" fontSize="small" /> Professional Information
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="designation" control={control} render={({ field }) => (
                <TextField {...field} label="Designation *" fullWidth
                  error={!!errors.designation} helperText={errors.designation?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Badge color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="position" control={control} render={({ field }) => (
                <TextField {...field} label="Position / Job Title *" fullWidth
                  error={!!errors.position} helperText={errors.position?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Business color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="department" control={control} render={({ field }) => (
                <FormControl fullWidth error={!!errors.department}>
                  <InputLabel>Department *</InputLabel>
                  <Select {...field} label="Department *">
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                    ))}
                  </Select>
                  {errors.department && <FormHelperText>{errors.department.message}</FormHelperText>}
                </FormControl>
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="employeeId" control={control} render={({ field }) => (
                <TextField 
                  {...field} 
                  label="Employee ID *" 
                  fullWidth
                  error={!!errors.employeeId} 
                  helperText={errors.employeeId?.message || "Unique identifier for the employee"}
                  slotProps={{ 
                    input: { 
                      startAdornment: <InputAdornment position="start"><VpnKey color="action" /></InputAdornment> 
                    } 
                  }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="employeeType" control={control} render={({ field }) => (
                <FormControl fullWidth error={!!errors.employeeType}>
                  <InputLabel>Employment Type *</InputLabel>
                  <Select {...field} label="Employment Type *">
                    <MenuItem value="permanent">Permanent</MenuItem>
                    <MenuItem value="contract">Contract</MenuItem>
                    <MenuItem value="intern">Intern</MenuItem>
                    <MenuItem value="temporary">Temporary</MenuItem>
                  </Select>
                  {errors.employeeType && <FormHelperText>{errors.employeeType.message}</FormHelperText>}
                </FormControl>
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="joiningDate" control={control} render={({ field }) => (
                <TextField {...field} label="Date of Joining *" type="date" fullWidth
                  error={!!errors.joiningDate} helperText={errors.joiningDate?.message}
                  slotProps={{ inputLabel: { shrink: true }, input: { startAdornment: <InputAdornment position="start"><CalendarToday color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="workMode" control={control} render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Work Mode</InputLabel>
                  <Select {...field} label="Work Mode">
                    <MenuItem value="onsite">Onsite</MenuItem>
                    <MenuItem value="remote">Remote</MenuItem>
                    <MenuItem value="hybrid">Hybrid</MenuItem>
                  </Select>
                </FormControl>
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="workLocation" control={control} render={({ field }) => (
                <TextField {...field} label="Work Location *" fullWidth
                  error={!!errors.workLocation} helperText={errors.workLocation?.message}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><LocationOn color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="reportingManager" control={control} render={({ field }) => (
                <TextField {...field} label="Reporting Manager" fullWidth
                  helperText="Optional"
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><Person color="action" /></InputAdornment> } }}
                />
              )} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Controller name="experience" control={control} render={({ field }) => (
                <TextField {...field} label="Experience (years)" type="number" fullWidth
                  helperText="Optional"
                  slotProps={{ input: { inputProps: { min: 0, max: 50 } } }}
                />
              )} />
            </Grid>
          </Grid>
        </Paper>

        {/* ── Address (Optional) ─────────────────────────── */}
        <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn color="primary" fontSize="small" /> Address <Typography variant="caption" color="text.secondary">(Optional)</Typography>
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Controller name="street" control={control} render={({ field }) => (
                <TextField {...field} label="Street Address" fullWidth />
              )} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller name="city" control={control} render={({ field }) => (
                <TextField {...field} label="City" fullWidth />
              )} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller name="state" control={control} render={({ field }) => (
                <TextField {...field} label="State" fullWidth />
              )} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller name="postalCode" control={control} render={({ field }) => (
                <TextField {...field} label="Postal Code" fullWidth />
              )} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller name="country" control={control} render={({ field }) => (
                <TextField {...field} label="Country" fullWidth />
              )} />
            </Grid>
          </Grid>
        </Paper>

        {/* ── Actions ───────────────────────────────────── */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            onClick={() => router.push('/dashboard/corporate/employees')}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            size="large"
          >
            {loading ? 'Adding Employee...' : 'Add Employee'}
          </Button>
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar((s) => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}