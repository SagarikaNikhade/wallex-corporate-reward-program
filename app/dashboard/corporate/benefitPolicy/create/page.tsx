// //  'use client';

// // import React, { useState, useEffect, useMemo } from 'react';
// // import {
// //   Box, Typography, Button, TextField, FormControl, InputLabel,
// //   Select, MenuItem, Chip, Avatar, Paper, Grid, InputAdornment,
// //   Switch, FormControlLabel, Divider, Alert, Autocomplete,
// //   IconButton, Card, CardContent, Tooltip, useTheme, alpha,
// //   Snackbar, CircularProgress, Stepper, Step, StepLabel,
// //   Container, Breadcrumbs, Link as MuiLink, Dialog, DialogTitle,
// //   DialogContent, DialogActions, Checkbox,
// // } from '@mui/material';
// // import {
// //   ArrowForward, ArrowBack, Check, Delete, Upload,
// //   Groups, Person, Business, WorkspacePremium,
// //   Stars, MonetizationOn, LocalOffer,
// //   ConfirmationNumber, AccountBalanceWallet,
// //   SportsScore, Preview, Save, HelpOutline,
// //   EmojiEvents, FlashOn, Repeat, Build, Policy as PolicyIcon,
// //   KeyboardArrowRight, CardGiftcard, Search as SearchIcon,
// //   FilterList, CheckCircle as CheckCircleIcon,
// // } from '@mui/icons-material';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { useRouter } from 'next/navigation';

// // // ─── Types ────────────────────────────────────────────────────────

// // interface PolicyForm {
// //   policyType: string;
// //   benefitType: string;
// //   policyName: string;
// //   description: string;
// //   document: File | null;
// //   triggerConfig: {
// //     type: string;
// //     schedule?: any;
// //     event?: any;
// //     condition?: any;
// //   };
// //   allowanceCycle: string;
// //   customCycleDays: string;
// //   startDate: string;
// //   endDate: string;
// //   expiryDays: string;
// //   hasExpiry: boolean;
// //   rewardType: string;
// //   disbursementAmount: string;
// //   perCycleAmount: string;
// //   maxRedemptionAmount: string;
// //   currency: string;
// //   voucherList: string[];
// //   applicabilityType: 'all' | 'department' | 'designation' | 'specific';
// //   departments: string[];
// //   designations: string[];
// //   specificEmployees: string[];
// //   notifyOnCreation: boolean;
// //   notifyOnDisbursement: boolean;
// //   notifyOnExpiry: boolean;
// //   notificationChannels: string[];
// //   benefitDetails: string;
// //   termsAndConditions: string;
// //   autoRenew: boolean;
// //   requireApproval: boolean;
// //   approverRole: string;
// //   isActive: boolean;
// // }

// // interface Department {
// //   _id: string;
// //   name: string;
// //   code?: string;
// //   description?: string;
// // }

// // interface Designation {
// //   _id: string;
// //   name: string;
// //   level?: number;
// //   description?: string;
// // }

// // interface Employee {
// //   _id: string;
// //   name: string;
// //   email: string;
// //   department?: Department | string;
// //   designation?: Designation | string;
// //   avatar?: string;
// //   employeeId?: string;
// // }

// // // ─── Constants ────────────────────────────────────────────────────

// // const POLICY_TYPES = [
// //   { value: 'one_time', label: 'One-Time', icon: <FlashOn />, desc: 'Single disbursement — spot award, referral', color: '#f59e0b' },
// //   { value: 'joining_bonus', label: 'Joining Bonus', icon: <CardGiftcard />, desc: 'Welcome bonus for new employees', color: '#ec489a' },
// //   { value: 'recurring', label: 'Recurring', icon: <Repeat />, desc: 'Repeating cycle allowance', color: '#3b82f6' },
// //   { value: 'milestone', label: 'Milestone', icon: <SportsScore />, desc: 'Achievement-based rewards', color: '#10b981' },
// //   { value: 'recognition', label: 'Recognition', icon: <EmojiEvents />, desc: 'Peer/manager recognition', color: '#8b5cf6' },
// //   { value: 'custom', label: 'Custom', icon: <Build />, desc: 'Fully manual control', color: '#ef4444' },
// // ];

// // const BENEFIT_TYPES: Record<string, string[]> = {
// //   one_time: ['Spot Award', 'Referral Bonus', 'Project Completion', 'Signing Bonus'],
// //   joining_bonus: ['Joining Bonus'],
// //   recurring: ['Travel Allowance', 'Food Allowance', 'Internet Allowance', 'Health Allowance', 'Learning Budget'],
// //   milestone: ['Work Anniversary', 'Sales Target', 'Promotion Bonus', 'Certification Reward'],
// //   recognition: ['Birthday Reward', 'Festival Bonus', 'Performance Award', 'Peer Recognition', 'Team Award'],
// //   custom: ['Custom Benefit'],
// // };

// // const REWARD_TYPES = [
// //   { value: 'points', label: 'Points', icon: <Stars />, color: '#f59e0b', desc: 'Redeemable reward points' },
// //   { value: 'coins', label: 'Coins', icon: <MonetizationOn />, color: '#10b981', desc: 'Internal currency coins' },
// //   { value: 'voucher', label: 'Voucher', icon: <LocalOffer />, color: '#3b82f6', desc: 'Brand gift vouchers' },
// //   { value: 'cash', label: 'Cash', icon: <AccountBalanceWallet />, color: '#8b5cf6', desc: 'Direct bank transfer' },
// //   { value: 'coupon', label: 'Coupon Code', icon: <ConfirmationNumber />, color: '#ef4444', desc: 'Discount coupon codes' },
// // ];

// // const APPLICABILITY_TYPES = [
// //   { value: 'all', label: 'All Employees', icon: <Groups />, desc: 'Every employee gets this benefit' },
// //   { value: 'department', label: 'By Department', icon: <Business />, desc: 'Specific departments only' },
// //   { value: 'designation', label: 'By Designation', icon: <WorkspacePremium />, desc: 'Specific designations/roles only' },
// //   { value: 'specific', label: 'Specific Employees', icon: <Person />, desc: 'Handpick individual employees' },
// // ];

// // const STEPS = ['Policy Identity', 'Trigger Setup', 'Reward Setup', 'Applicability', 
// //     // 'Notifications'
// // ];

// // // ─── Helper Components ────────────────────────────────────────────

// // const PolicyTypeCard = ({ type, selected, onSelect }: any) => {
// //   const theme = useTheme();
// //   return (
// //     <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
// //       <Card
// //         onClick={() => onSelect(type.value)}
// //         sx={{
// //           cursor: 'pointer',
// //           border: `2px solid ${selected ? type.color : theme.palette.divider}`,
// //           borderRadius: 3,
// //           bgcolor: selected ? alpha(type.color, 0.08) : theme.palette.background.paper,
// //           transition: 'all 0.2s',
// //           position: 'relative',
// //           '&:hover': {
// //             borderColor: type.color,
// //             boxShadow: `0 8px 24px ${alpha(type.color, 0.2)}`,
// //             transform: 'translateY(-4px)',
// //           },
// //         }}
// //       >
// //         {selected && (
// //           <Box sx={{ position: 'absolute', top: -10, right: -10, bgcolor: type.color, borderRadius: '50%', p: 0.5 }}>
// //             <Check sx={{ fontSize: 14, color: 'white' }} />
// //           </Box>
// //         )}
// //         <CardContent sx={{ textAlign: 'center', p: 2.5 }}>
// //           <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, width: 56, height: 56, mx: 'auto', mb: 1.5 }}>
// //             {type.icon}
// //           </Avatar>
// //           <Typography variant="subtitle1" fontWeight={700}>{type.label}</Typography>
// //           <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{type.desc}</Typography>
// //         </CardContent>
// //       </Card>
// //     </motion.div>
// //   );
// // };

// // const RewardTypeCard = ({ type, selected, onSelect }: any) => {
// //   const theme = useTheme();
// //   return (
// //     <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
// //       <Box
// //         onClick={() => onSelect(type.value)}
// //         sx={{
// //           cursor: 'pointer',
// //           p: 2,
// //           borderRadius: 3,
// //           border: `2px solid ${selected ? type.color : theme.palette.divider}`,
// //           bgcolor: selected ? alpha(type.color, 0.08) : 'transparent',
// //           textAlign: 'center',
// //           transition: 'all 0.2s',
// //           '&:hover': { borderColor: type.color, bgcolor: alpha(type.color, 0.04) },
// //         }}
// //       >
// //         <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, mx: 'auto', mb: 1, width: 48, height: 48 }}>
// //           {type.icon}
// //         </Avatar>
// //         <Typography variant="body2" fontWeight={700}>{type.label}</Typography>
// //         <Typography variant="caption" color="text.secondary">{type.desc}</Typography>
// //       </Box>
// //     </motion.div>
// //   );
// // };

// // // ─── Main Component ───────────────────────────────────────────────

// // export default function CreateBenefitPolicyPage() {
// //   const theme = useTheme();
// //   const router = useRouter();
// //   const [activeStep, setActiveStep] = useState(0);
// //   const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
// //   const [submitting, setSubmitting] = useState(false);
// //   const [previewOpen, setPreviewOpen] = useState(false);
// //   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

// //   // API Data States
// //   const [departments, setDepartments] = useState<Department[]>([]);
// //   const [designations, setDesignations] = useState<Designation[]>([]);
// //   const [employees, setEmployees] = useState<Employee[]>([]);
// //   const [loadingData, setLoadingData] = useState(false);

// //   // UI States
// //   const [newVoucher, setNewVoucher] = useState('');
// //   const [showValidation, setShowValidation] = useState(false);
// //   const [dragActive, setDragActive] = useState(false);

// //   // State for Step 4 - Applicability
// //   const [selectedDepartment, setSelectedDepartment] = useState<string>('');
// //   const [selectedDesignation, setSelectedDesignation] = useState<string>('');
// //   const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
// //   const [showEmployeeList, setShowEmployeeList] = useState(false);
// //   const [selectAllFiltered, setSelectAllFiltered] = useState(false);
// //   const [searchTerm, setSearchTerm] = useState('');

// //   const [form, setForm] = useState<PolicyForm>({
// //     policyType: '',
// //     benefitType: '',
// //     policyName: '',
// //     description: '',
// //     document: null,
// //     triggerConfig: {
// //       type: 'manual',
// //     },
// //     allowanceCycle: '',
// //     customCycleDays: '',
// //     startDate: '',
// //     endDate: '',
// //     expiryDays: '',
// //     hasExpiry: false,
// //     rewardType: '',
// //     disbursementAmount: '',
// //     perCycleAmount: '',
// //     maxRedemptionAmount: '',
// //     currency: 'INR',
// //     voucherList: [],
// //     applicabilityType: 'all',
// //     departments: [],
// //     designations: [],
// //     specificEmployees: [],
// //     notifyOnCreation: true,
// //     notifyOnDisbursement: true,
// //     notifyOnExpiry: true,
// //     notificationChannels: ['email', 'in_app'],
// //     benefitDetails: '',
// //     termsAndConditions: '',
// //     autoRenew: false,
// //     requireApproval: false,
// //     approverRole: '',
// //     isActive: true,
// //   });

// //   const set = (key: keyof PolicyForm, value: any) => {
// //     if (key === 'triggerConfig') {
// //       setForm(f => ({ ...f, triggerConfig: value }));
// //     } else {
// //       setForm(f => ({ ...f, [key]: value }));
// //     }
// //   };

// //   // ─── Helper functions for department/designation (ALL AT TOP LEVEL) ───

// //   // Get unique departments from employees
// //   const getUniqueDepartments = () => {
// //     const deptMap = new Map();
// //     employees.forEach(emp => {
// //       if (emp.department) {
// //         let deptId, deptName;
// //         if (typeof emp.department === 'object') {
// //           deptId = emp.department._id;
// //           deptName = emp.department.name;
// //         } else {
// //           deptId = emp.department;
// //           deptName = emp.department;
// //         }
// //         if (!deptMap.has(deptId)) {
// //           deptMap.set(deptId, { _id: deptId, name: deptName });
// //         }
// //       }
// //     });
// //     return Array.from(deptMap.values());
// //   };

// //   // Get designations for selected department
// //   const getDesignationsForDepartment = () => {
// //     if (!selectedDepartment) return [];
// //     const desigMap = new Map();
    
// //     employees.forEach(emp => {
// //       if (emp.department) {
// //         let empDeptId;
// //         if (typeof emp.department === 'object') {
// //           empDeptId = emp.department._id;
// //         } else {
// //           empDeptId = emp.department;
// //         }
        
// //         if (empDeptId === selectedDepartment && emp.designation) {
// //           let desigId, desigName;
// //           if (typeof emp.designation === 'object') {
// //             desigId = emp.designation._id;
// //             desigName = emp.designation.name;
// //           } else {
// //             desigId = emp.designation;
// //             desigName = emp.designation;
// //           }
// //           if (!desigMap.has(desigId)) {
// //             desigMap.set(desigId, { _id: desigId, name: desigName });
// //           }
// //         }
// //       }
// //     });
// //     return Array.from(desigMap.values());
// //   };

// //   // Get filtered employees based on selection
// //   const getFilteredEmployeesList = () => {
// //     let filtered = employees;
    
// //     if (selectedDepartment) {
// //       filtered = filtered.filter(emp => {
// //         if (!emp.department) return false;
// //         const empDeptId = typeof emp.department === 'object' ? emp.department._id : emp.department;
// //         return empDeptId === selectedDepartment;
// //       });
// //     }
    
// //     if (selectedDesignation) {
// //       filtered = filtered.filter(emp => {
// //         if (!emp.designation) return false;
// //         const empDesigId = typeof emp.designation === 'object' ? emp.designation._id : emp.designation;
// //         return empDesigId === selectedDesignation;
// //       });
// //     }
    
// //     return filtered;
// //   };

// //   // Get department name from ID
// //   const getDepartmentName = (deptId: string) => {
// //     const dept = getUniqueDepartments().find(d => d._id === deptId);
// //     return dept?.name || 'Unknown';
// //   };

// //   // Get designation name from ID
// //   const getDesignationName = (desigId: string) => {
// //     const desig = getDesignationsForDepartment().find(d => d._id === desigId);
// //     return desig?.name || 'Unknown';
// //   };

// //   // Get display name for department (handles both string and object)
// //   const getDisplayDepartment = (dept: any) => {
// //     if (!dept) return 'No Dept';
// //     if (typeof dept === 'object') return dept.name;
// //     return dept;
// //   };

// //   // Get display name for designation (handles both string and object)
// //   const getDisplayDesignation = (desig: any) => {
// //     if (!desig) return 'No Designation';
// //     if (typeof desig === 'object') return desig.name;
// //     return desig;
// //   };

// //   // Update filtered employees when filters change
// //   useEffect(() => {
// //     const filtered = getFilteredEmployeesList();
// //     setFilteredEmployees(filtered);
// //     setShowEmployeeList(filtered.length > 0);
// //     setSelectAllFiltered(false);
// //   }, [selectedDepartment, selectedDesignation, employees]);

// //   // Check if all filtered employees are selected
// //   useEffect(() => {
// //     const filteredIds = filteredEmployees.map(emp => emp._id);
// //     const allSelected = filteredIds.length > 0 && filteredIds.every(id => form.specificEmployees.includes(id));
// //     setSelectAllFiltered(allSelected);
// //   }, [form.specificEmployees, filteredEmployees]);

// //   // Handle select all employees from current filter
// //   const handleSelectAllFiltered = () => {
// //     if (selectAllFiltered) {
// //       const filteredIds = filteredEmployees.map(emp => emp._id);
// //       set('specificEmployees', form.specificEmployees.filter(id => !filteredIds.includes(id)));
// //     } else {
// //       const filteredIds = filteredEmployees.map(emp => emp._id);
// //       const newSelection = [...new Set([...form.specificEmployees, ...filteredIds])];
// //       set('specificEmployees', newSelection);
// //     }
// //     setSelectAllFiltered(!selectAllFiltered);
// //   };

// //   // Handle clear all selections
// //   const handleClearAll = () => {
// //     setSelectedDepartment('');
// //     setSelectedDesignation('');
// //     set('specificEmployees', []);
// //     setSelectAllFiltered(false);
// //   };

// //   // Filter employees for search
// //   const filteredEmployeesBySearch = employees.filter(emp => {
// //     const empName = emp.name?.toLowerCase() || '';
// //     const empEmail = emp.email?.toLowerCase() || '';
// //     const empDept = getDisplayDepartment(emp.department).toLowerCase();
// //     const empDesig = getDisplayDesignation(emp.designation).toLowerCase();
// //     const search = searchTerm.toLowerCase();
    
// //     return empName.includes(search) || 
// //            empEmail.includes(search) || 
// //            empDept.includes(search) || 
// //            empDesig.includes(search);
// //   });

// //   const uniqueDepartmentsList = getUniqueDepartments();
// //   const designationsForSelectedDept = getDesignationsForDepartment();

// //   // ─── API Calls ─────────────────────────────────────────────────────

// //   const fetchDepartments = async () => {
// //     try {
// //       const token = localStorage.getItem('token');
// //       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments/`, {
// //         headers: {
// //           'Authorization': `Bearer ${token}`,
// //           'Content-Type': 'application/json',
// //         },
// //       });

// //       if (!response.ok) throw new Error('Failed to fetch departments');

// //       const data = await response.json();
// //       const departmentsData = data.data || data.departments || data;
// //       setDepartments(Array.isArray(departmentsData) ? departmentsData : []);
// //     } catch (error) {
// //       console.error('Error fetching departments:', error);
// //       setSnackbar({ open: true, message: 'Failed to load departments', severity: 'error' });
// //     }
// //   };

// //   const fetchDesignations = async () => {
// //     try {
// //       const token = localStorage.getItem('token');
// //       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations`, {
// //         headers: {
// //           'Authorization': `Bearer ${token}`,
// //           'Content-Type': 'application/json',
// //         },
// //       });

// //       if (!response.ok) throw new Error('Failed to fetch designations');

// //       const data = await response.json();
// //       const designationsData = data.data || data.designations || data;
// //       setDesignations(Array.isArray(designationsData) ? designationsData : []);
// //     } catch (error) {
// //       console.error('Error fetching designations:', error);
// //       setSnackbar({ open: true, message: 'Failed to load designations', severity: 'error' });
// //     }
// //   };

// //   const fetchEmployees = async () => {
// //     try {
// //       const token = localStorage.getItem('token');
// //       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
// //         headers: {
// //           'Authorization': `Bearer ${token}`,
// //           'Content-Type': 'application/json',
// //         },
// //       });

// //       if (!response.ok) throw new Error('Failed to fetch employees');

// //       const data = await response.json();
// //       const employeesData = data.data || data.employees || data;
// //       setEmployees(Array.isArray(employeesData) ? employeesData : []);
// //     } catch (error) {
// //       console.error('Error fetching employees:', error);
// //       setSnackbar({ open: true, message: 'Failed to load employees', severity: 'error' });
// //     }
// //   };

// //   // Load all data on component mount
// //   useEffect(() => {
// //     const loadData = async () => {
// //       setLoadingData(true);
// //       await Promise.all([
// //         fetchDepartments(),
// //         fetchDesignations(),
// //         fetchEmployees(),
// //       ]);
// //       setLoadingData(false);
// //     };

// //     loadData();
// //   }, []);

// //   const handleNext = () => {
// //     if (!isStepValid(activeStep)) {
// //       setShowValidation(true);
// //       return;
// //     }
// //     setCompletedSteps(prev => new Set([...prev, activeStep]));
// //     setActiveStep(prev => prev + 1);
// //     setShowValidation(false);
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   const handleBack = () => setActiveStep(prev => prev - 1);

// //   const handleSubmit = async () => {
// //     setSubmitting(true);
// //     try {
// //       const token = localStorage.getItem('token');
// //       const formData = new FormData();

// //       const submitData = {
// //         ...form,
// //         departments: form.departments,
// //         designations: form.designations,
// //         specificEmployees: form.specificEmployees,
// //         triggerConfig: JSON.stringify(form.triggerConfig),
// //       };

// //       Object.entries(submitData).forEach(([key, value]) => {
// //         if (value instanceof File) {
// //           formData.append(key, value);
// //         } else if (Array.isArray(value)) {
// //           formData.append(key, JSON.stringify(value));
// //         } else if (value !== null && value !== undefined && typeof value !== 'object') {
// //           formData.append(key, String(value));
// //         } else if (value && typeof value === 'object') {
// //           formData.append(key, JSON.stringify(value));
// //         }
// //       });

// //       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/policies`, {
// //         method: 'POST',
// //         headers: { Authorization: `Bearer ${token}` },
// //         body: formData,
// //       });

// //       const result = await response.json();
// //       if (result.success) {
// //         setSnackbar({ open: true, message: 'Benefit policy created successfully!', severity: 'success' });
// //         setTimeout(() => router.push('/dashboard/corporate/benefits'), 1500);
// //       } else {
// //         setSnackbar({ open: true, message: result.message || 'Failed to create policy', severity: 'error' });
// //       }
// //     } catch (error) {
// //       console.error('Submit error:', error);
// //       setSnackbar({ open: true, message: 'Network error. Please try again.', severity: 'error' });
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const isStepValid = (step: number) => {
// //     switch (step) {
// //       case 0: return !!form.policyType && !!form.policyName;
// //       case 1: return !!form.triggerConfig.type;
// //       case 2: return !!form.rewardType && !!form.disbursementAmount;
// //       case 3: return !!form.applicabilityType;
// //       case 4: return true;
// //       default: return false;
// //     }
// //   };

// //   // ─── Step 1: Policy Identity ──────────────────────────────────

// //   const renderStep1 = () => (
// //     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
// //       <Box>
// //         <Typography variant="h6" fontWeight={700} gutterBottom>Choose Policy Type</Typography>
// //         <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Select the type of benefit policy you want to create</Typography>

// //         <Grid container spacing={2} sx={{ mb: 4 }}>
// //           {POLICY_TYPES.map(type => (
// //             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={type.value}>
// //               <PolicyTypeCard type={type} selected={form.policyType === type.value} onSelect={(v: string) => { set('policyType', v); set('benefitType', ''); }} />
// //             </Grid>
// //           ))}
// //         </Grid>

// //         {form.policyType && (
// //           <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
// //             <Divider sx={{ my: 3 }} />
// //             <Typography variant="subtitle1" fontWeight={600} gutterBottom>Benefit Type</Typography>
// //             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
// //               {(BENEFIT_TYPES[form.policyType] || []).map(bt => (
// //                 <Chip key={bt} label={bt} onClick={() => set('benefitType', bt)} color={form.benefitType === bt ? 'primary' : 'default'} variant={form.benefitType === bt ? 'filled' : 'outlined'} sx={{ fontWeight: 500, cursor: 'pointer', py: 2.5 }} />
// //               ))}
// //             </Box>

// //             <Grid container spacing={3}>
// //               <Grid size={{ xs: 12, md: 6 }}>
// //                 <TextField label="Policy Name *" value={form.policyName} onChange={e => set('policyName', e.target.value)} fullWidth placeholder="e.g., Monthly Travel Allowance Q1 2026" helperText="Give this policy a clear, descriptive name" />
// //               </Grid>
// //               <Grid size={{ xs: 12, md: 6 }}>
// //                 <TextField label="Policy Description" value={form.description} onChange={e => set('description', e.target.value)} fullWidth multiline rows={2} placeholder="Brief description of what this policy covers..." />
// //               </Grid>

// //               <Grid size={{ xs: 12 }}>
// //                 <Typography variant="subtitle2" fontWeight={600} gutterBottom>Policy Document <Typography component="span" variant="caption" color="text.secondary">(Optional)</Typography></Typography>
// //                 <Box onDragOver={(e) => { e.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)} onDrop={(e) => { e.preventDefault(); setDragActive(false); const file = e.dataTransfer.files[0]; if (file) set('document', file); }} sx={{ border: `2px ${dragActive ? 'solid' : 'dashed'} ${form.document ? theme.palette.success.main : dragActive ? theme.palette.primary.main : theme.palette.divider}`, borderRadius: 3, p: 2, bgcolor: form.document ? alpha(theme.palette.success.main, 0.04) : dragActive ? alpha(theme.palette.primary.main, 0.04) : alpha(theme.palette.primary.main, 0.02), cursor: 'pointer' }} component="label">
// //                   <input type="file" hidden accept=".pdf,.doc,.docx" onChange={e => set('document', e.target.files?.[0] || null)} />
// //                   <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
// //                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
// //                       <Avatar sx={{ bgcolor: form.document ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.primary.main, 0.1), color: form.document ? theme.palette.success.main : theme.palette.primary.main, width: 48, height: 48 }}>{form.document ? <Check /> : <Upload />}</Avatar>
// //                       <Box>{form.document ? (<><Typography variant="body2" fontWeight={600} color="success.main">{form.document.name}</Typography><Typography variant="caption" color="text.secondary">{(form.document.size / 1024 / 1024).toFixed(2)} MB • Click to replace</Typography></>) : (<><Typography variant="body2" fontWeight={500}>Upload Policy Document</Typography><Typography variant="caption" color="text.secondary">Drag & drop or click to upload</Typography></>)}</Box>
// //                     </Box>
// //                     {form.document && (<IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); set('document', null); }}><Delete fontSize="small" /></IconButton>)}
// //                   </Box>
// //                 </Box>
// //                 <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>Maximum file size: 5MB. Supported formats: PDF, DOC, DOCX</Typography>
// //               </Grid>
// //             </Grid>
// //           </motion.div>
// //         )}
// //       </Box>
// //     </motion.div>
// //   );

// //   // ─── Step 2: Trigger Setup ─────────────────────────────────────

// //   const renderStep2 = () => (
// //     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
// //       <Typography variant="h6" fontWeight={700} gutterBottom>Trigger Setup</Typography>
// //       <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define when this benefit should be triggered</Typography>

// //       <Alert severity="info" sx={{ mb: 3 }}>
// //         Select the trigger type for this policy. You can choose manual, scheduled, event-based, or condition-based triggers.
// //       </Alert>

// //       <FormControl fullWidth>
// //         <InputLabel>Trigger Type</InputLabel>
// //         <Select
// //           value={form.triggerConfig.type}
// //           label="Trigger Type"
// //           onChange={(e) => set('triggerConfig', { ...form.triggerConfig, type: e.target.value })}
// //         >
// //           <MenuItem value="manual">Manual - Admin triggers manually</MenuItem>
// //           <MenuItem value="schedule">Scheduled - Recurring schedule</MenuItem>
// //           <MenuItem value="event">Event-Based - Triggered by events</MenuItem>
// //           <MenuItem value="condition">Condition-Based - Triggered when conditions are met</MenuItem>
// //           <MenuItem value="api">API - External system triggers</MenuItem>
// //         </Select>
// //       </FormControl>

// //       <Grid container spacing={3} sx={{ mt: 2 }}>
// //         <Grid size={{ xs: 12, md: 6 }}>
// //           <TextField label="Policy Start Date" type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} />
// //         </Grid>
// //         <Grid size={{ xs: 12, md: 6 }}>
// //           <TextField label="Policy End Date" type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} helperText="Leave empty for indefinite" />
// //         </Grid>
// //       </Grid>
// //     </motion.div>
// //   );

// //   // ─── Step 3: Rewards ──────────────────────────────────────────

// //   const renderStep3 = () => (
// //     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
// //       <Typography variant="h6" fontWeight={700} gutterBottom>Reward Configuration</Typography>
// //       <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define what type of reward employees receive</Typography>

// //       <Typography variant="subtitle2" fontWeight={600} gutterBottom>Reward Type *</Typography>
// //       <Grid container spacing={2} sx={{ mb: 4 }}>
// //         {REWARD_TYPES.map(type => (
// //           <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={type.value}>
// //             <RewardTypeCard type={type} selected={form.rewardType === type.value} onSelect={(v: string) => set('rewardType', v)} />
// //           </Grid>
// //         ))}
// //       </Grid>

// //       <TextField
// //         label="Disbursement Amount *"
// //         value={form.disbursementAmount}
// //         onChange={e => set('disbursementAmount', e.target.value)}
// //         type="number"
// //         fullWidth
// //         sx={{ mb: 3 }}
// //         InputProps={{
// //           startAdornment: <InputAdornment position="start">{form.rewardType === 'points' || form.rewardType === 'coins' ? '⭐' : '₹'}</InputAdornment>,
// //         }}
// //       />

// //       <FormControl fullWidth sx={{ mb: 3 }}>
// //         <InputLabel>Currency</InputLabel>
// //         <Select value={form.currency} label="Currency" onChange={e => set('currency', e.target.value)}>
// //           <MenuItem value="INR">₹ INR — Indian Rupee</MenuItem>
// //           <MenuItem value="USD">$ USD — US Dollar</MenuItem>
// //           <MenuItem value="EUR">€ EUR — Euro</MenuItem>
// //           <MenuItem value="GBP">£ GBP — British Pound</MenuItem>
// //         </Select>
// //       </FormControl>
// //     </motion.div>
// //   );

// //   // ─── Step 4: Applicability ────────────────────────────────────

// //   const renderStep4 = () => {
// //     if (loadingData) {
// //       return (
// //         <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
// //           <CircularProgress />
// //         </Box>
// //       );
// //     }

// //     return (
// //       <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
// //         <Typography variant="h6" fontWeight={700} gutterBottom>Who Gets This Benefit?</Typography>
// //         <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
// //           Filter employees by department and designation, or search for specific employees
// //         </Typography>

// //         {/* Filter Section */}
// //         <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
// //           <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //             <FilterList color="primary" /> Filter Employees
// //           </Typography>
          
// //           <Grid container spacing={3}>
// //             {/* Department Filter */}
// //             <Grid size={{ xs: 12, md: 6 }}>
// //               <FormControl fullWidth>
// //                 <InputLabel>Department</InputLabel>
// //                 <Select
// //                   value={selectedDepartment}
// //                   label="Department"
// //                   onChange={(e) => {
// //                     setSelectedDepartment(e.target.value);
// //                     setSelectedDesignation('');
// //                   }}
// //                 >
// //                   <MenuItem value="">All Departments</MenuItem>
// //                   {uniqueDepartmentsList.map((dept) => (
// //                     <MenuItem key={dept._id} value={dept._id}>
// //                       {dept.name}
// //                     </MenuItem>
// //                   ))}
// //                 </Select>
// //               </FormControl>
// //             </Grid>

// //             {/* Designation Filter */}
// //             <Grid size={{ xs: 12, md: 6 }}>
// //               <FormControl fullWidth disabled={!selectedDepartment}>
// //                 <InputLabel>Designation</InputLabel>
// //                 <Select
// //                   value={selectedDesignation}
// //                   label="Designation"
// //                   onChange={(e) => setSelectedDesignation(e.target.value)}
// //                 >
// //                   <MenuItem value="">All Designations</MenuItem>
// //                   {designationsForSelectedDept.map((desig) => (
// //                     <MenuItem key={desig._id} value={desig._id}>
// //                       {desig.name}
// //                     </MenuItem>
// //                   ))}
// //                 </Select>
// //               </FormControl>
// //             </Grid>
// //           </Grid>

// //           {(selectedDepartment || selectedDesignation) && (
// //             <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
// //               <Typography variant="caption" color="text.secondary">Active Filters:</Typography>
// //               {selectedDepartment && (
// //                 <Chip 
// //                   label={`Department: ${getDepartmentName(selectedDepartment)}`}
// //                   size="small"
// //                   onDelete={() => setSelectedDepartment('')}
// //                 />
// //               )}
// //               {selectedDesignation && (
// //                 <Chip 
// //                   label={`Designation: ${getDesignationName(selectedDesignation)}`}
// //                   size="small"
// //                   onDelete={() => setSelectedDesignation('')}
// //                 />
// //               )}
// //               <Button size="small" onClick={handleClearAll} color="error">
// //                 Clear All Filters
// //               </Button>
// //             </Box>
// //           )}
// //         </Paper>

// //         {/* Employee List Section */}
// //         {showEmployeeList && (
// //           <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
// //             <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
// //               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
// //                 <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //                   <Person color="primary" /> Employees
// //                   <Chip 
// //                     label={`${filteredEmployees.length} employee${filteredEmployees.length !== 1 ? 's' : ''}`} 
// //                     size="small" 
// //                     color="primary" 
// //                     variant="outlined"
// //                   />
// //                 </Typography>
                
// //                 {filteredEmployees.length > 0 && (
// //                   <Button 
// //                     size="small" 
// //                     variant={selectAllFiltered ? "contained" : "outlined"}
// //                     onClick={handleSelectAllFiltered}
// //                     color={selectAllFiltered ? "success" : "primary"}
// //                   >
// //                     {selectAllFiltered ? "Deselect All" : "Select All"}
// //                   </Button>
// //                 )}
// //               </Box>

// //               <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
// //                 {selectedDepartment && !selectedDesignation && `Showing all employees in ${getDepartmentName(selectedDepartment)} department`}
// //                 {selectedDepartment && selectedDesignation && `Showing ${getDesignationName(selectedDesignation)}s in ${getDepartmentName(selectedDepartment)} department`}
// //                 {!selectedDepartment && !selectedDesignation && 'Showing all employees (no filters applied)'}
// //               </Typography>
              
// //               <Box sx={{ maxHeight: 400, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
// //                 {filteredEmployees.map((emp) => (
// //                   <Box
// //                     key={emp._id}
// //                     onClick={() => {
// //                       const exists = form.specificEmployees.includes(emp._id);
// //                       set('specificEmployees', exists
// //                         ? form.specificEmployees.filter(id => id !== emp._id)
// //                         : [...form.specificEmployees, emp._id]);
// //                     }}
// //                     sx={{
// //                       display: 'flex',
// //                       alignItems: 'center',
// //                       gap: 2,
// //                       p: 2,
// //                       cursor: 'pointer',
// //                       borderBottom: `1px solid ${theme.palette.divider}`,
// //                       bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
// //                       '&:hover': {
// //                         bgcolor: alpha(theme.palette.primary.main, 0.02),
// //                       },
// //                     }}
// //                   >
// //                     <Checkbox
// //                       checked={form.specificEmployees.includes(emp._id)}
// //                       onChange={() => {}}
// //                       sx={{ p: 0 }}
// //                     />
// //                     <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
// //                       {emp.name?.charAt(0) || 'U'}
// //                     </Avatar>
// //                     <Box sx={{ flex: 1 }}>
// //                       <Typography variant="body2" fontWeight={500}>{emp.name}</Typography>
// //                       <Typography variant="caption" color="text.secondary">
// //                         {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
// //                       </Typography>
// //                     </Box>
// //                     <Chip
// //                       label={getDisplayDepartment(emp.department)}
// //                       size="small"
// //                       variant="outlined"
// //                       sx={{ fontSize: '0.7rem' }}
// //                     />
// //                     <Chip
// //                       label={getDisplayDesignation(emp.designation)}
// //                       size="small"
// //                       variant="outlined"
// //                       sx={{ fontSize: '0.7rem' }}
// //                     />
// //                   </Box>
// //                 ))}
// //                 {filteredEmployees.length === 0 && (
// //                   <Box sx={{ p: 3, textAlign: 'center' }}>
// //                     <Typography variant="body2" color="text.secondary">
// //                       No employees found matching the selected filters
// //                     </Typography>
// //                   </Box>
// //                 )}
// //               </Box>
// //             </Paper>
// //           </motion.div>
// //         )}

// //         {/* Individual Employee Search Section */}
// //         <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
// //           <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //             <SearchIcon color="primary" /> Search & Select Individual Employees
// //           </Typography>
// //           <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
// //             Search for employees by name, email, department, or designation
// //           </Typography>
          
// //           <TextField
// //             placeholder="Search employees by name, email, department, or designation..."
// //             value={searchTerm}
// //             onChange={(e) => setSearchTerm(e.target.value)}
// //             fullWidth
// //             size="small"
// //             sx={{ mb: 2 }}
// //             InputProps={{
// //               startAdornment: (
// //                 <InputAdornment position="start">
// //                   <SearchIcon />
// //                 </InputAdornment>
// //               ),
// //             }}
// //           />
          
// //           {searchTerm && (
// //             <Box sx={{ maxHeight: 300, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
// //               {filteredEmployeesBySearch.map((emp) => (
// //                 <Box
// //                   key={emp._id}
// //                   onClick={() => {
// //                     const exists = form.specificEmployees.includes(emp._id);
// //                     set('specificEmployees', exists
// //                       ? form.specificEmployees.filter(id => id !== emp._id)
// //                       : [...form.specificEmployees, emp._id]);
// //                   }}
// //                   sx={{
// //                     display: 'flex',
// //                     alignItems: 'center',
// //                     gap: 2,
// //                     p: 2,
// //                     cursor: 'pointer',
// //                     borderBottom: `1px solid ${theme.palette.divider}`,
// //                     bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
// //                     '&:hover': {
// //                       bgcolor: alpha(theme.palette.primary.main, 0.02),
// //                     },
// //                   }}
// //                 >
// //                   <Checkbox
// //                     checked={form.specificEmployees.includes(emp._id)}
// //                     onChange={() => {}}
// //                     sx={{ p: 0 }}
// //                   />
// //                   <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
// //                     {emp.name?.charAt(0) || 'U'}
// //                   </Avatar>
// //                   <Box sx={{ flex: 1 }}>
// //                     <Typography variant="body2" fontWeight={500}>{emp.name}</Typography>
// //                     <Typography variant="caption" color="text.secondary">
// //                       {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
// //                     </Typography>
// //                   </Box>
// //                 </Box>
// //               ))}
// //               {filteredEmployeesBySearch.length === 0 && (
// //                 <Box sx={{ p: 3, textAlign: 'center' }}>
// //                   <Typography variant="body2" color="text.secondary">No employees found</Typography>
// //                 </Box>
// //               )}
// //             </Box>
// //           )}
// //         </Paper>

// //         {/* Selected Employees Summary */}
// //         {form.specificEmployees.length > 0 && (
// //           <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: alpha(theme.palette.success.main, 0.02) }}>
// //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
// //               <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //                 <CheckCircleIcon color="success" /> Selected Employees ({form.specificEmployees.length})
// //               </Typography>
// //               <Button size="small" color="error" onClick={() => set('specificEmployees', [])}>
// //                 Clear All
// //               </Button>
// //             </Box>
// //             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
// //               {form.specificEmployees.map(id => {
// //                 const emp = employees.find(e => e._id === id);
// //                 return emp ? (
// //                   <Chip
// //                     key={id}
// //                     label={`${emp.firstName} (${getDisplayDepartment(emp.department)})`}
// //                     onDelete={() => set('specificEmployees', form.specificEmployees.filter(i => i !== id))}
// //                     color="primary"
// //                     variant="outlined"
// //                   />
// //                 ) : null;
// //               })}
// //             </Box>
// //           </Paper>
// //         )}

// //         {form.specificEmployees.length === 0 && (
// //           <Alert severity="info" sx={{ borderRadius: 2, mt: 2 }}>
// //             <Typography variant="body2" fontWeight={500}>No employees selected yet</Typography>
// //             <Typography variant="caption" color="text.secondary">
// //               Use the filters above to select employees by department/designation, or search for individual employees
// //             </Typography>
// //           </Alert>
// //         )}
// //       </motion.div>
// //     );
// //   };

// //   // ─── Step 5: Notifications ─────────────────────────────────────

// //   const renderStep5 = () => (
// //     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
// //       <Typography variant="h6" fontWeight={700} gutterBottom>Notifications & Policy Details</Typography>

// //       <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
// //         <Typography variant="subtitle1" fontWeight={600} gutterBottom>Notification Settings</Typography>
// //         <FormControlLabel control={<Switch checked={form.notifyOnCreation} onChange={e => set('notifyOnCreation', e.target.checked)} />} label="On Policy Creation" />
// //         <FormControlLabel control={<Switch checked={form.notifyOnDisbursement} onChange={e => set('notifyOnDisbursement', e.target.checked)} />} label="On Disbursement" />
// //         <FormControlLabel control={<Switch checked={form.notifyOnExpiry} onChange={e => set('notifyOnExpiry', e.target.checked)} />} label="Before Expiry" />
// //       </Paper>

// //       <TextField
// //         label="Benefit Details"
// //         value={form.benefitDetails}
// //         onChange={e => set('benefitDetails', e.target.value)}
// //         fullWidth
// //         multiline
// //         rows={3}
// //         sx={{ mb: 3 }}
// //         placeholder="Describe what this benefit includes..."
// //       />

// //       <TextField
// //         label="Terms & Conditions"
// //         value={form.termsAndConditions}
// //         onChange={e => set('termsAndConditions', e.target.value)}
// //         fullWidth
// //         multiline
// //         rows={4}
// //         placeholder="List the terms and conditions..."
// //       />

// //       <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mt: 3 }}>
// //         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //           <Box>
// //             <Typography variant="subtitle1" fontWeight={600}>Activate Policy Immediately</Typography>
// //             <Typography variant="caption" color="text.secondary">Policy will start disbursing based on trigger once activated</Typography>
// //           </Box>
// //           <Switch checked={form.isActive} onChange={e => set('isActive', e.target.checked)} color="success" />
// //         </Box>
// //       </Paper>
// //     </motion.div>
// //   );

// //   const STEP_RENDERERS = [renderStep1, renderStep2, renderStep3, renderStep4, 
// //     // renderStep5
// //   ];

// //   return (
// //     <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
// //       {/* Header */}
// //       <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', position: 'sticky', top: 0, zIndex: 10 }}>
// //         <Container maxWidth="xl" sx={{ py: 2 }}>
// //           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
// //             <Box>
// //               <Breadcrumbs separator={<KeyboardArrowRight fontSize="small" />} sx={{ mb: 1 }}>
// //                 <MuiLink component="button" onClick={() => router.push('/dashboard')} underline="hover" color="inherit">Dashboard</MuiLink>
// //                 <MuiLink component="button" onClick={() => router.push('/dashboard/corporate/benefits')} underline="hover" color="inherit">Benefits</MuiLink>
// //                 <Typography color="text.primary" fontWeight={500}>Create Policy</Typography>
// //               </Breadcrumbs>
// //               <Typography variant="h4" fontWeight={700}>Create Benefit Policy</Typography>
// //               <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Configure a new reward or allowance policy for your employees</Typography>
// //             </Box>
// //             <Box sx={{ display: 'flex', gap: 1.5 }}>
// //               <Button variant="outlined" startIcon={<Preview />} onClick={() => setPreviewOpen(true)} sx={{ borderRadius: 2 }}>Preview</Button>
// //               <Button variant="outlined" color="error" onClick={() => router.push('/dashboard/corporate/benefits')} sx={{ borderRadius: 2 }}>Cancel</Button>
// //             </Box>
// //           </Box>
// //         </Container>
// //       </Box>

// //       <Container maxWidth="xl" sx={{ py: 4 }}>
// //         <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
// //           {STEPS.map((label, index) => (
// //             <Step key={label} completed={completedSteps.has(index)}>
// //               <StepLabel>{label}</StepLabel>
// //             </Step>
// //           ))}
// //         </Stepper>

// //         <Paper elevation={0} sx={{ borderRadius: 4, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden', mb: 4 }}>
// //           <Box sx={{ p: 4 }}>
// //             <AnimatePresence mode="wait">{STEP_RENDERERS[activeStep]()}</AnimatePresence>
// //             {showValidation && !isStepValid(activeStep) && <Alert severity="warning" sx={{ mt: 3, borderRadius: 2 }}>Please fill in all required fields before proceeding.</Alert>}
// //           </Box>

// //           <Box sx={{ p: 3, bgcolor: alpha(theme.palette.primary.main, 0.02), borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //             <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0} sx={{ borderRadius: 2, px: 3 }}>Back</Button>
// //             <Typography variant="caption" color="text.secondary">Step {activeStep + 1} of {STEPS.length}</Typography>
// //             {activeStep === STEPS.length - 1 ? (
// //               <Button variant="contained" startIcon={submitting ? <CircularProgress size={20} /> : <Save />} onClick={handleSubmit} disabled={submitting} sx={{ borderRadius: 2, px: 4, py: 1, background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.success.dark})` }}>{submitting ? 'Creating Policy...' : 'Create Policy'}</Button>
// //             ) : (
// //               <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ borderRadius: 2, px: 4 }}>Next</Button>
// //             )}
// //           </Box>
// //         </Paper>

// //         <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.04), border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`, borderRadius: 3 }}>
// //           <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
// //             <HelpOutline color="info" />
// //             <Box><Typography variant="subtitle2" fontWeight={600} gutterBottom>Need help creating policies?</Typography><Typography variant="body2" color="text.secondary">Policies define how and when employees receive benefits. You can set up manual, scheduled, event-based, or condition-based triggers.</Typography></Box>
// //           </CardContent>
// //         </Card>
// //       </Container>

// //       <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
// //         <DialogTitle sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Preview color="primary" /><Typography variant="h6" fontWeight={600}>Policy Preview</Typography></Box></DialogTitle>
// //         <DialogContent dividers>
// //           <Grid container spacing={2}>
// //             {[
// //               { label: 'Policy Type', value: POLICY_TYPES.find(p => p.value === form.policyType)?.label },
// //               { label: 'Benefit Type', value: form.benefitType },
// //               { label: 'Name', value: form.policyName },
// //               { label: 'Reward Type', value: REWARD_TYPES.find(r => r.value === form.rewardType)?.label },
// //               { label: 'Amount', value: `${form.currency} ${form.disbursementAmount || '0'}` },
// //               { label: 'Applicability', value: APPLICABILITY_TYPES.find(a => a.value === form.applicabilityType)?.label },
// //               { label: 'Status', value: form.isActive ? 'Active' : 'Inactive' },
// //             ].map(item => (
// //               <Grid size={{ xs: 6 }} key={item.label}>
// //                 <Typography variant="caption" color="text.secondary">{item.label}</Typography>
// //                 <Typography variant="body2" fontWeight={600}>{item.value || '—'}</Typography>
// //               </Grid>
// //             ))}
// //           </Grid>
// //         </DialogContent>
// //         <DialogActions><Button onClick={() => setPreviewOpen(false)}>Close</Button></DialogActions>
// //       </Dialog>

// //       <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
// //         <Alert severity={snackbar.severity} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>{snackbar.message}</Alert>
// //       </Snackbar>
// //     </Box>
// //   );
// // }




// 'use client';

// import React, { useState, useEffect, useMemo } from 'react';
// import {
//   Box, Typography, Button, TextField, FormControl, InputLabel,
//   Select, MenuItem, Chip, Avatar, Paper, Grid, InputAdornment,
//   Switch, FormControlLabel, Divider, Alert, Autocomplete,
//   IconButton, Card, CardContent, Tooltip, useTheme, alpha,
//   Snackbar, CircularProgress, Stepper, Step, StepLabel,
//   Container, Breadcrumbs, Link as MuiLink, Dialog, DialogTitle,
//   DialogContent, DialogActions, Checkbox,
// } from '@mui/material';
// import {
//   ArrowForward, ArrowBack, Check, Delete, Upload,
//   Groups, Person, Business, WorkspacePremium,
//   Stars, MonetizationOn, LocalOffer,
//   ConfirmationNumber, AccountBalanceWallet,
//   SportsScore, Preview, Save, HelpOutline,
//   EmojiEvents, FlashOn, Repeat, Build, Policy as PolicyIcon,
//   KeyboardArrowRight, CardGiftcard, Search as SearchIcon,
//   FilterList, CheckCircle as CheckCircleIcon,
// } from '@mui/icons-material';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useRouter } from 'next/navigation';
// import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
// import { CreatePolicyDTO } from '@/app/types/benefitPolicy.types';

// // ─── Types ────────────────────────────────────────────────────────

// interface PolicyForm {
//   policyType: string;
//   benefitType: string;
//   policyName: string;
//   description: string;
//   document: File | null;
//   triggerConfig: {
//     type: string;
//     schedule?: any;
//     event?: any;
//     condition?: any;
//   };
//   allowanceCycle: string;
//   customCycleDays: string;
//   startDate: string;
//   endDate: string;
//   expiryDays: string;
//   hasExpiry: boolean;
//   rewardType: string;
//   disbursementAmount: string;
//   perCycleAmount: string;
//   maxRedemptionAmount: string;
//   currency: string;
//   voucherList: string[];
//   applicabilityType: 'all' | 'department' | 'designation' | 'specific';
//   departments: string[];
//   designations: string[];
//   specificEmployees: string[];
//   notifyOnCreation: boolean;
//   notifyOnDisbursement: boolean;
//   notifyOnExpiry: boolean;
//   notificationChannels: string[];
//   benefitDetails: string;
//   termsAndConditions: string;
//   autoRenew: boolean;
//   requireApproval: boolean;
//   approverRole: string;
//   isActive: boolean;
// }

// interface Department {
//   _id: string;
//   name: string;
//   code?: string;
//   description?: string;
// }

// interface Designation {
//   _id: string;
//   name: string;
//   level?: number;
//   description?: string;
// }

// interface Employee {
//   _id: string;
//   name?: string;
//   firstName?: string;
//   lastName?: string;
//   email: string;
//   department?: Department | string;
//   designation?: Designation | string;
//   avatar?: string;
//   employeeId?: string;
// }

// // ─── Constants ────────────────────────────────────────────────────

// const POLICY_TYPES = [
//   { value: 'one_time', label: 'One-Time', icon: <FlashOn />, desc: 'Single disbursement — spot award, referral', color: '#f59e0b' },
//   { value: 'joining_bonus', label: 'Joining Bonus', icon: <CardGiftcard />, desc: 'Welcome bonus for new employees', color: '#ec489a' },
//   { value: 'recurring', label: 'Recurring', icon: <Repeat />, desc: 'Repeating cycle allowance', color: '#3b82f6' },
//   { value: 'milestone', label: 'Milestone', icon: <SportsScore />, desc: 'Achievement-based rewards', color: '#10b981' },
//   { value: 'recognition', label: 'Recognition', icon: <EmojiEvents />, desc: 'Peer/manager recognition', color: '#8b5cf6' },
//   { value: 'custom', label: 'Custom', icon: <Build />, desc: 'Fully manual control', color: '#ef4444' },
// ];

// const BENEFIT_TYPES: Record<string, string[]> = {
//   one_time: ['Spot Award', 'Referral Bonus', 'Project Completion', 'Signing Bonus'],
//   joining_bonus: ['Joining Bonus'],
//   recurring: ['Travel Allowance', 'Food Allowance', 'Internet Allowance', 'Health Allowance', 'Learning Budget'],
//   milestone: ['Work Anniversary', 'Sales Target', 'Promotion Bonus', 'Certification Reward'],
//   recognition: ['Birthday Reward', 'Festival Bonus', 'Performance Award', 'Peer Recognition', 'Team Award'],
//   custom: ['Custom Benefit'],
// };

// const REWARD_TYPES = [
//   { value: 'points', label: 'Points', icon: <Stars />, color: '#f59e0b', desc: 'Redeemable reward points' },
//   { value: 'coins', label: 'Coins', icon: <MonetizationOn />, color: '#10b981', desc: 'Internal currency coins' },
//   { value: 'voucher', label: 'Voucher', icon: <LocalOffer />, color: '#3b82f6', desc: 'Brand gift vouchers' },
//   { value: 'cash', label: 'Cash', icon: <AccountBalanceWallet />, color: '#8b5cf6', desc: 'Direct bank transfer' },
//   { value: 'coupon', label: 'Coupon Code', icon: <ConfirmationNumber />, color: '#ef4444', desc: 'Discount coupon codes' },
// ];

// const APPLICABILITY_TYPES = [
//   { value: 'all', label: 'All Employees', icon: <Groups />, desc: 'Every employee gets this benefit' },
//   { value: 'department', label: 'By Department', icon: <Business />, desc: 'Specific departments only' },
//   { value: 'designation', label: 'By Designation', icon: <WorkspacePremium />, desc: 'Specific designations/roles only' },
//   { value: 'specific', label: 'Specific Employees', icon: <Person />, desc: 'Handpick individual employees' },
// ];

// const STEPS = ['Policy Identity', 'Trigger Setup', 'Reward Setup', 'Applicability'];

// // ─── Helper Components ────────────────────────────────────────────

// const PolicyTypeCard = ({ type, selected, onSelect }: any) => {
//   const theme = useTheme();
//   return (
//     <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
//       <Card
//         onClick={() => onSelect(type.value)}
//         sx={{
//           cursor: 'pointer',
//           border: `2px solid ${selected ? type.color : theme.palette.divider}`,
//           borderRadius: 3,
//           bgcolor: selected ? alpha(type.color, 0.08) : theme.palette.background.paper,
//           transition: 'all 0.2s',
//           position: 'relative',
//           '&:hover': {
//             borderColor: type.color,
//             boxShadow: `0 8px 24px ${alpha(type.color, 0.2)}`,
//             transform: 'translateY(-4px)',
//           },
//         }}
//       >
//         {selected && (
//           <Box sx={{ position: 'absolute', top: -10, right: -10, bgcolor: type.color, borderRadius: '50%', p: 0.5 }}>
//             <Check sx={{ fontSize: 14, color: 'white' }} />
//           </Box>
//         )}
//         <CardContent sx={{ textAlign: 'center', p: 2.5 }}>
//           <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, width: 56, height: 56, mx: 'auto', mb: 1.5 }}>
//             {type.icon}
//           </Avatar>
//           <Typography variant="subtitle1" fontWeight={700}>{type.label}</Typography>
//           <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{type.desc}</Typography>
//         </CardContent>
//       </Card>
//     </motion.div>
//   );
// };

// const RewardTypeCard = ({ type, selected, onSelect }: any) => {
//   const theme = useTheme();
//   return (
//     <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//       <Box
//         onClick={() => onSelect(type.value)}
//         sx={{
//           cursor: 'pointer',
//           p: 2,
//           borderRadius: 3,
//           border: `2px solid ${selected ? type.color : theme.palette.divider}`,
//           bgcolor: selected ? alpha(type.color, 0.08) : 'transparent',
//           textAlign: 'center',
//           transition: 'all 0.2s',
//           '&:hover': { borderColor: type.color, bgcolor: alpha(type.color, 0.04) },
//         }}
//       >
//         <Avatar sx={{ bgcolor: alpha(type.color, 0.15), color: type.color, mx: 'auto', mb: 1, width: 48, height: 48 }}>
//           {type.icon}
//         </Avatar>
//         <Typography variant="body2" fontWeight={700}>{type.label}</Typography>
//         <Typography variant="caption" color="text.secondary">{type.desc}</Typography>
//       </Box>
//     </motion.div>
//   );
// };

// // ─── Main Component ───────────────────────────────────────────────

// export default function CreateBenefitPolicyPage() {
//   const theme = useTheme();
//   const router = useRouter();
//   const { createPolicy, loading: apiLoading } = useBenefitPolicy();
  
//   const [activeStep, setActiveStep] = useState(0);
//   const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
//   const [submitting, setSubmitting] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

//   // API Data States
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [designations, setDesignations] = useState<Designation[]>([]);
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [loadingData, setLoadingData] = useState(false);

//   // UI States
//   const [newVoucher, setNewVoucher] = useState('');
//   const [showValidation, setShowValidation] = useState(false);
//   const [dragActive, setDragActive] = useState(false);

//   // State for Step 4 - Applicability
//   const [selectedDepartment, setSelectedDepartment] = useState<string>('');
//   const [selectedDesignation, setSelectedDesignation] = useState<string>('');
//   const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
//   const [showEmployeeList, setShowEmployeeList] = useState(false);
//   const [selectAllFiltered, setSelectAllFiltered] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const [form, setForm] = useState<PolicyForm>({
//     policyType: '',
//     benefitType: '',
//     policyName: '',
//     description: '',
//     document: null,
//     triggerConfig: {
//       type: 'manual',
//     },
//     allowanceCycle: '',
//     customCycleDays: '',
//     startDate: '',
//     endDate: '',
//     expiryDays: '',
//     hasExpiry: false,
//     rewardType: '',
//     disbursementAmount: '',
//     perCycleAmount: '',
//     maxRedemptionAmount: '',
//     currency: 'INR',
//     voucherList: [],
//     applicabilityType: 'all',
//     departments: [],
//     designations: [],
//     specificEmployees: [],
//     notifyOnCreation: true,
//     notifyOnDisbursement: true,
//     notifyOnExpiry: true,
//     notificationChannels: ['email', 'in_app'],
//     benefitDetails: '',
//     termsAndConditions: '',
//     autoRenew: false,
//     requireApproval: false,
//     approverRole: '',
//     isActive: true,
//   });

//   const set = (key: keyof PolicyForm, value: any) => {
//     if (key === 'triggerConfig') {
//       setForm(f => ({ ...f, triggerConfig: value }));
//     } else {
//       setForm(f => ({ ...f, [key]: value }));
//     }
//   };

//   // Helper functions
//   const getEmployeeFullName = (emp: Employee) => {
//     if (emp.firstName && emp.lastName) return `${emp.firstName} ${emp.lastName}`;
//     if (emp.name) return emp.name;
//     return 'Unknown';
//   };

//   // Get unique departments from employees
//   const getUniqueDepartments = () => {
//     const deptMap = new Map();
//     employees.forEach(emp => {
//       if (emp.department) {
//         let deptId, deptName;
//         if (typeof emp.department === 'object') {
//           deptId = emp.department._id;
//           deptName = emp.department.name;
//         } else {
//           deptId = emp.department;
//           deptName = emp.department;
//         }
//         if (!deptMap.has(deptId)) {
//           deptMap.set(deptId, { _id: deptId, name: deptName });
//         }
//       }
//     });
//     return Array.from(deptMap.values());
//   };

//   // Get designations for selected department
//   const getDesignationsForDepartment = () => {
//     if (!selectedDepartment) return [];
//     const desigMap = new Map();
    
//     employees.forEach(emp => {
//       if (emp.department) {
//         let empDeptId;
//         if (typeof emp.department === 'object') {
//           empDeptId = emp.department._id;
//         } else {
//           empDeptId = emp.department;
//         }
        
//         if (empDeptId === selectedDepartment && emp.designation) {
//           let desigId, desigName;
//           if (typeof emp.designation === 'object') {
//             desigId = emp.designation._id;
//             desigName = emp.designation.name;
//           } else {
//             desigId = emp.designation;
//             desigName = emp.designation;
//           }
//           if (!desigMap.has(desigId)) {
//             desigMap.set(desigId, { _id: desigId, name: desigName });
//           }
//         }
//       }
//     });
//     return Array.from(desigMap.values());
//   };

//   // Get filtered employees based on selection
//   const getFilteredEmployeesList = () => {
//     let filtered = employees;
    
//     if (selectedDepartment) {
//       filtered = filtered.filter(emp => {
//         if (!emp.department) return false;
//         const empDeptId = typeof emp.department === 'object' ? emp.department._id : emp.department;
//         return empDeptId === selectedDepartment;
//       });
//     }
    
//     if (selectedDesignation) {
//       filtered = filtered.filter(emp => {
//         if (!emp.designation) return false;
//         const empDesigId = typeof emp.designation === 'object' ? emp.designation._id : emp.designation;
//         return empDesigId === selectedDesignation;
//       });
//     }
    
//     return filtered;
//   };

//   // Get department name from ID
//   const getDepartmentName = (deptId: string) => {
//     const dept = getUniqueDepartments().find(d => d._id === deptId);
//     return dept?.name || 'Unknown';
//   };

//   // Get designation name from ID
//   const getDesignationName = (desigId: string) => {
//     const desig = getDesignationsForDepartment().find(d => d._id === desigId);
//     return desig?.name || 'Unknown';
//   };

//   // Get display name for department
//   const getDisplayDepartment = (dept: any) => {
//     if (!dept) return 'No Dept';
//     if (typeof dept === 'object') return dept.name;
//     return dept;
//   };

//   // Get display name for designation
//   const getDisplayDesignation = (desig: any) => {
//     if (!desig) return 'No Designation';
//     if (typeof desig === 'object') return desig.name;
//     return desig;
//   };

//   // Update filtered employees when filters change
//   useEffect(() => {
//     const filtered = getFilteredEmployeesList();
//     setFilteredEmployees(filtered);
//     setShowEmployeeList(filtered.length > 0);
//     setSelectAllFiltered(false);
//   }, [selectedDepartment, selectedDesignation, employees]);

//   // Check if all filtered employees are selected
//   useEffect(() => {
//     const filteredIds = filteredEmployees.map(emp => emp._id);
//     const allSelected = filteredIds.length > 0 && filteredIds.every(id => form.specificEmployees.includes(id));
//     setSelectAllFiltered(allSelected);
//   }, [form.specificEmployees, filteredEmployees]);

//   // Handle select all employees from current filter
//   const handleSelectAllFiltered = () => {
//     if (selectAllFiltered) {
//       const filteredIds = filteredEmployees.map(emp => emp._id);
//       set('specificEmployees', form.specificEmployees.filter(id => !filteredIds.includes(id)));
//     } else {
//       const filteredIds = filteredEmployees.map(emp => emp._id);
//       const newSelection = [...new Set([...form.specificEmployees, ...filteredIds])];
//       set('specificEmployees', newSelection);
//     }
//     setSelectAllFiltered(!selectAllFiltered);
//   };

//   // Handle clear all selections
//   const handleClearAll = () => {
//     setSelectedDepartment('');
//     setSelectedDesignation('');
//     set('specificEmployees', []);
//     setSelectAllFiltered(false);
//   };

//   // Filter employees for search
//   const filteredEmployeesBySearch = employees.filter(emp => {
//     const empName = getEmployeeFullName(emp).toLowerCase();
//     const empEmail = emp.email?.toLowerCase() || '';
//     const empDept = getDisplayDepartment(emp.department).toLowerCase();
//     const empDesig = getDisplayDesignation(emp.designation).toLowerCase();
//     const search = searchTerm.toLowerCase();
    
//     return empName.includes(search) || 
//            empEmail.includes(search) || 
//            empDept.includes(search) || 
//            empDesig.includes(search);
//   });

//   const uniqueDepartmentsList = getUniqueDepartments();
//   const designationsForSelectedDept = getDesignationsForDepartment();

//   // ─── API Calls ─────────────────────────────────────────────────────

//   const fetchDepartments = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) throw new Error('Failed to fetch departments');

//       const data = await response.json();
//       const departmentsData = data.data || data.departments || data;
//       setDepartments(Array.isArray(departmentsData) ? departmentsData : []);
//     } catch (error) {
//       console.error('Error fetching departments:', error);
//       setSnackbar({ open: true, message: 'Failed to load departments', severity: 'error' });
//     }
//   };

//   const fetchDesignations = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) throw new Error('Failed to fetch designations');

//       const data = await response.json();
//       const designationsData = data.data || data.designations || data;
//       setDesignations(Array.isArray(designationsData) ? designationsData : []);
//     } catch (error) {
//       console.error('Error fetching designations:', error);
//       setSnackbar({ open: true, message: 'Failed to load designations', severity: 'error' });
//     }
//   };

//   const fetchEmployees = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) throw new Error('Failed to fetch employees');

//       const data = await response.json();
//       const employeesData = data.data || data.employees || data;
//       setEmployees(Array.isArray(employeesData) ? employeesData : []);
//     } catch (error) {
//       console.error('Error fetching employees:', error);
//       setSnackbar({ open: true, message: 'Failed to load employees', severity: 'error' });
//     }
//   };

//   // Load all data on component mount
//   useEffect(() => {
//     const loadData = async () => {
//       setLoadingData(true);
//       await Promise.all([
//         fetchDepartments(),
//         fetchDesignations(),
//         fetchEmployees(),
//       ]);
//       setLoadingData(false);
//     };

//     loadData();
//   }, []);

//   const handleNext = () => {
//     if (!isStepValid(activeStep)) {
//       setShowValidation(true);
//       return;
//     }
//     setCompletedSteps(prev => new Set([...prev, activeStep]));
//     setActiveStep(prev => prev + 1);
//     setShowValidation(false);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleBack = () => setActiveStep(prev => prev - 1);

//   // ✅ CORRECTED handleSubmit - Using the API hook
//   const handleSubmit = async () => {
//     if (!isStepValid(activeStep)) {
//       setShowValidation(true);
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const submitData: CreatePolicyDTO = {
//         name: form.policyName,
//         title: form.benefitType || form.policyName,
//         type: form.policyType,
//         description: form.description,
//         rewardType: form.rewardType as 'points' | 'cash' | 'voucher',
//         amount: parseFloat(form.disbursementAmount) || 0,
//         applicableAll: form.applicabilityType === 'all',
//         applicableDepartments: form.applicabilityType === 'department' ? form.departments : undefined,
//         applicableRoles: form.applicabilityType === 'designation' ? form.designations : undefined,
//         scheduleType: form.policyType === 'one_time' ? 'one_time' : 
//                       form.policyType === 'recurring' ? 'monthly' : 'on_event',
//         triggerEvent: form.triggerConfig.type === 'event' ? form.triggerConfig.event : undefined,
//         validFrom: form.startDate ? new Date(form.startDate) : new Date(),
//         validTo: form.endDate ? new Date(form.endDate) : new Date('2099-12-31'),
//         totalBudget: form.disbursementAmount ? parseFloat(form.disbursementAmount) * (form.specificEmployees.length || 1) : undefined,
//         notifications: {
//           email: form.notifyOnCreation || form.notifyOnDisbursement,
//           inApp: true,
//         },
//         status: form.isActive ? 'active' : 'draft',
//         autoDisburse: form.triggerConfig.type === 'schedule',
//       };

//       // ✅ Call the API through the hook
//       await createPolicy(submitData);
      
//       setSnackbar({ open: true, message: 'Benefit policy created successfully!', severity: 'success' });
//       setTimeout(() => router.push('/dashboard/corporate/benefitPolicy'), 1500);
//     } catch (error: any) {
//       console.error('Create policy error:', error);
//       setSnackbar({ open: true, message: error.message || 'Failed to create policy', severity: 'error' });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const isStepValid = (step: number) => {
//     switch (step) {
//       case 0: return !!form.policyType && !!form.policyName;
//       case 1: return !!form.triggerConfig.type;
//       case 2: return !!form.rewardType && !!form.disbursementAmount && parseFloat(form.disbursementAmount) > 0;
//       case 3: return !!form.applicabilityType;
//       default: return true;
//     }
//   };

//   // ─── Step Renderers ──────────────────────────────────────────────
//   // (Keep your existing renderStep1, renderStep2, renderStep3, renderStep4 functions - they are fine)

//   const renderStep1 = () => (
//     // ... keep your existing renderStep1 code ...
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
//       <Box>
//         <Typography variant="h6" fontWeight={700} gutterBottom>Choose Policy Type</Typography>
//         <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Select the type of benefit policy you want to create</Typography>

//         <Grid container spacing={2} sx={{ mb: 4 }}>
//           {POLICY_TYPES.map(type => (
//             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={type.value}>
//               <PolicyTypeCard type={type} selected={form.policyType === type.value} onSelect={(v: string) => { set('policyType', v); set('benefitType', ''); }} />
//             </Grid>
//           ))}
//         </Grid>

//         {form.policyType && (
//           <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
//             <Divider sx={{ my: 3 }} />
//             <Typography variant="subtitle1" fontWeight={600} gutterBottom>Benefit Type</Typography>
//             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
//               {(BENEFIT_TYPES[form.policyType] || []).map(bt => (
//                 <Chip key={bt} label={bt} onClick={() => set('benefitType', bt)} color={form.benefitType === bt ? 'primary' : 'default'} variant={form.benefitType === bt ? 'filled' : 'outlined'} sx={{ fontWeight: 500, cursor: 'pointer', py: 2.5 }} />
//               ))}
//             </Box>

//             <Grid container spacing={3}>
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <TextField label="Policy Name *" value={form.policyName} onChange={e => set('policyName', e.target.value)} fullWidth placeholder="e.g., Monthly Travel Allowance Q1 2026" helperText="Give this policy a clear, descriptive name" />
//               </Grid>
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <TextField label="Policy Description" value={form.description} onChange={e => set('description', e.target.value)} fullWidth multiline rows={2} placeholder="Brief description of what this policy covers..." />
//               </Grid>

//               <Grid size={{ xs: 12 }}>
//                 <Typography variant="subtitle2" fontWeight={600} gutterBottom>Policy Document <Typography component="span" variant="caption" color="text.secondary">(Optional)</Typography></Typography>
//                 <Box onDragOver={(e) => { e.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)} onDrop={(e) => { e.preventDefault(); setDragActive(false); const file = e.dataTransfer.files[0]; if (file) set('document', file); }} sx={{ border: `2px ${dragActive ? 'solid' : 'dashed'} ${form.document ? theme.palette.success.main : dragActive ? theme.palette.primary.main : theme.palette.divider}`, borderRadius: 3, p: 2, bgcolor: form.document ? alpha(theme.palette.success.main, 0.04) : dragActive ? alpha(theme.palette.primary.main, 0.04) : alpha(theme.palette.primary.main, 0.02), cursor: 'pointer' }} component="label">
//                   <input type="file" hidden accept=".pdf,.doc,.docx" onChange={e => set('document', e.target.files?.[0] || null)} />
//                   <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: form.document ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.primary.main, 0.1), color: form.document ? theme.palette.success.main : theme.palette.primary.main, width: 48, height: 48 }}>{form.document ? <Check /> : <Upload />}</Avatar>
//                       <Box>{form.document ? (<><Typography variant="body2" fontWeight={600} color="success.main">{form.document.name}</Typography><Typography variant="caption" color="text.secondary">{(form.document.size / 1024 / 1024).toFixed(2)} MB • Click to replace</Typography></>) : (<><Typography variant="body2" fontWeight={500}>Upload Policy Document</Typography><Typography variant="caption" color="text.secondary">Drag & drop or click to upload</Typography></>)}</Box>
//                     </Box>
//                     {form.document && (<IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); set('document', null); }}><Delete fontSize="small" /></IconButton>)}
//                   </Box>
//                 </Box>
//                 <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>Maximum file size: 5MB. Supported formats: PDF, DOC, DOCX</Typography>
//               </Grid>
//             </Grid>
//           </motion.div>
//         )}
//       </Box>
//     </motion.div>
//   );

//   const renderStep2 = () => (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
//       <Typography variant="h6" fontWeight={700} gutterBottom>Trigger Setup</Typography>
//       <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define when this benefit should be triggered</Typography>

//       <Alert severity="info" sx={{ mb: 3 }}>
//         Select the trigger type for this policy. You can choose manual, scheduled, event-based, or condition-based triggers.
//       </Alert>

//       <FormControl fullWidth>
//         <InputLabel>Trigger Type</InputLabel>
//         <Select
//           value={form.triggerConfig.type}
//           label="Trigger Type"
//           onChange={(e) => set('triggerConfig', { ...form.triggerConfig, type: e.target.value })}
//         >
//           <MenuItem value="manual">Manual - Admin triggers manually</MenuItem>
//           <MenuItem value="schedule">Scheduled - Recurring schedule</MenuItem>
//           <MenuItem value="event">Event-Based - Triggered by events</MenuItem>
//           <MenuItem value="condition">Condition-Based - Triggered when conditions are met</MenuItem>
//           <MenuItem value="api">API - External system triggers</MenuItem>
//         </Select>
//       </FormControl>

//       <Grid container spacing={3} sx={{ mt: 2 }}>
//         <Grid size={{ xs: 12, md: 6 }}>
//           <TextField label="Policy Start Date" type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} />
//         </Grid>
//         <Grid size={{ xs: 12, md: 6 }}>
//           <TextField label="Policy End Date" type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} helperText="Leave empty for indefinite" />
//         </Grid>
//       </Grid>
//     </motion.div>
//   );

//   const renderStep3 = () => (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
//       <Typography variant="h6" fontWeight={700} gutterBottom>Reward Configuration</Typography>
//       <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define what type of reward employees receive</Typography>

//       <Typography variant="subtitle2" fontWeight={600} gutterBottom>Reward Type *</Typography>
//       <Grid container spacing={2} sx={{ mb: 4 }}>
//         {REWARD_TYPES.map(type => (
//           <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={type.value}>
//             <RewardTypeCard type={type} selected={form.rewardType === type.value} onSelect={(v: string) => set('rewardType', v)} />
//           </Grid>
//         ))}
//       </Grid>

//       <TextField
//         label="Disbursement Amount *"
//         value={form.disbursementAmount}
//         onChange={e => set('disbursementAmount', e.target.value)}
//         type="number"
//         fullWidth
//         sx={{ mb: 3 }}
//         InputProps={{
//           startAdornment: <InputAdornment position="start">{form.rewardType === 'points' || form.rewardType === 'coins' ? '⭐' : '₹'}</InputAdornment>,
//         }}
//         helperText="Enter the amount in points or currency"
//       />

//       <FormControl fullWidth sx={{ mb: 3 }}>
//         <InputLabel>Currency</InputLabel>
//         <Select value={form.currency} label="Currency" onChange={e => set('currency', e.target.value)}>
//           <MenuItem value="INR">₹ INR — Indian Rupee</MenuItem>
//           <MenuItem value="USD">$ USD — US Dollar</MenuItem>
//           <MenuItem value="EUR">€ EUR — Euro</MenuItem>
//           <MenuItem value="GBP">£ GBP — British Pound</MenuItem>
//         </Select>
//       </FormControl>
//     </motion.div>
//   );

//   const renderStep4 = () => {
//     if (loadingData) {
//       return (
//         <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
//           <CircularProgress />
//         </Box>
//       );
//     }

//     return (
//       <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
//         <Typography variant="h6" fontWeight={700} gutterBottom>Who Gets This Benefit?</Typography>
//         <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
//           Filter employees by department and designation, or search for specific employees
//         </Typography>

//         {/* Filter Section */}
//         <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
//           <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <FilterList color="primary" /> Filter Employees
//           </Typography>
          
//           <Grid container spacing={3}>
//             <Grid size={{ xs: 12, md: 6 }}>
//               <FormControl fullWidth>
//                 <InputLabel>Department</InputLabel>
//                 <Select
//                   value={selectedDepartment}
//                   label="Department"
//                   onChange={(e) => {
//                     setSelectedDepartment(e.target.value);
//                     setSelectedDesignation('');
//                   }}
//                 >
//                   <MenuItem value="">All Departments</MenuItem>
//                   {uniqueDepartmentsList.map((dept) => (
//                     <MenuItem key={dept._id} value={dept._id}>
//                       {dept.name}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>

//             <Grid size={{ xs: 12, md: 6 }}>
//               <FormControl fullWidth disabled={!selectedDepartment}>
//                 <InputLabel>Designation</InputLabel>
//                 <Select
//                   value={selectedDesignation}
//                   label="Designation"
//                   onChange={(e) => setSelectedDesignation(e.target.value)}
//                 >
//                   <MenuItem value="">All Designations</MenuItem>
//                   {designationsForSelectedDept.map((desig) => (
//                     <MenuItem key={desig._id} value={desig._id}>
//                       {desig.name}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>

//           {(selectedDepartment || selectedDesignation) && (
//             <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
//               <Typography variant="caption" color="text.secondary">Active Filters:</Typography>
//               {selectedDepartment && (
//                 <Chip 
//                   label={`Department: ${getDepartmentName(selectedDepartment)}`}
//                   size="small"
//                   onDelete={() => setSelectedDepartment('')}
//                 />
//               )}
//               {selectedDesignation && (
//                 <Chip 
//                   label={`Designation: ${getDesignationName(selectedDesignation)}`}
//                   size="small"
//                   onDelete={() => setSelectedDesignation('')}
//                 />
//               )}
//               <Button size="small" onClick={handleClearAll} color="error">
//                 Clear All Filters
//               </Button>
//             </Box>
//           )}
//         </Paper>

//         {/* Employee List Section */}
//         {showEmployeeList && (
//           <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
//             <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                 <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <Person color="primary" /> Employees
//                   <Chip 
//                     label={`${filteredEmployees.length} employee${filteredEmployees.length !== 1 ? 's' : ''}`} 
//                     size="small" 
//                     color="primary" 
//                     variant="outlined"
//                   />
//                 </Typography>
                
//                 {filteredEmployees.length > 0 && (
//                   <Button 
//                     size="small" 
//                     variant={selectAllFiltered ? "contained" : "outlined"}
//                     onClick={handleSelectAllFiltered}
//                     color={selectAllFiltered ? "success" : "primary"}
//                   >
//                     {selectAllFiltered ? "Deselect All" : "Select All"}
//                   </Button>
//                 )}
//               </Box>

//               <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
//                 {selectedDepartment && !selectedDesignation && `Showing all employees in ${getDepartmentName(selectedDepartment)} department`}
//                 {selectedDepartment && selectedDesignation && `Showing ${getDesignationName(selectedDesignation)}s in ${getDepartmentName(selectedDepartment)} department`}
//                 {!selectedDepartment && !selectedDesignation && 'Showing all employees (no filters applied)'}
//               </Typography>
              
//               <Box sx={{ maxHeight: 400, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
//                 {filteredEmployees.map((emp) => (
//                   <Box
//                     key={emp._id}
//                     onClick={() => {
//                       const exists = form.specificEmployees.includes(emp._id);
//                       set('specificEmployees', exists
//                         ? form.specificEmployees.filter(id => id !== emp._id)
//                         : [...form.specificEmployees, emp._id]);
//                     }}
//                     sx={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: 2,
//                       p: 2,
//                       cursor: 'pointer',
//                       borderBottom: `1px solid ${theme.palette.divider}`,
//                       bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
//                       '&:hover': {
//                         bgcolor: alpha(theme.palette.primary.main, 0.02),
//                       },
//                     }}
//                   >
//                     <Checkbox
//                       checked={form.specificEmployees.includes(emp._id)}
//                       onChange={() => {}}
//                       sx={{ p: 0 }}
//                     />
//                     <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
//                       {getEmployeeFullName(emp).charAt(0) || 'U'}
//                     </Avatar>
//                     <Box sx={{ flex: 1 }}>
//                       <Typography variant="body2" fontWeight={500}>{getEmployeeFullName(emp)}</Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
//                       </Typography>
//                     </Box>
//                     <Chip
//                       label={getDisplayDepartment(emp.department)}
//                       size="small"
//                       variant="outlined"
//                       sx={{ fontSize: '0.7rem' }}
//                     />
//                     <Chip
//                       label={getDisplayDesignation(emp.designation)}
//                       size="small"
//                       variant="outlined"
//                       sx={{ fontSize: '0.7rem' }}
//                     />
//                   </Box>
//                 ))}
//                 {filteredEmployees.length === 0 && (
//                   <Box sx={{ p: 3, textAlign: 'center' }}>
//                     <Typography variant="body2" color="text.secondary">
//                       No employees found matching the selected filters
//                     </Typography>
//                   </Box>
//                 )}
//               </Box>
//             </Paper>
//           </motion.div>
//         )}

//         {/* Individual Employee Search Section */}
//         <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
//           <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <SearchIcon color="primary" /> Search & Select Individual Employees
//           </Typography>
//           <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
//             Search for employees by name, email, department, or designation
//           </Typography>
          
//           <TextField
//             placeholder="Search employees by name, email, department, or designation..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             fullWidth
//             size="small"
//             sx={{ mb: 2 }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon />
//                 </InputAdornment>
//               ),
//             }}
//           />
          
//           {searchTerm && (
//             <Box sx={{ maxHeight: 300, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
//               {filteredEmployeesBySearch.map((emp) => (
//                 <Box
//                   key={emp._id}
//                   onClick={() => {
//                     const exists = form.specificEmployees.includes(emp._id);
//                     set('specificEmployees', exists
//                       ? form.specificEmployees.filter(id => id !== emp._id)
//                       : [...form.specificEmployees, emp._id]);
//                   }}
//                   sx={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 2,
//                     p: 2,
//                     cursor: 'pointer',
//                     borderBottom: `1px solid ${theme.palette.divider}`,
//                     bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
//                     '&:hover': {
//                       bgcolor: alpha(theme.palette.primary.main, 0.02),
//                     },
//                   }}
//                 >
//                   <Checkbox
//                     checked={form.specificEmployees.includes(emp._id)}
//                     onChange={() => {}}
//                     sx={{ p: 0 }}
//                   />
//                   <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
//                     {getEmployeeFullName(emp).charAt(0) || 'U'}
//                   </Avatar>
//                   <Box sx={{ flex: 1 }}>
//                     <Typography variant="body2" fontWeight={500}>{getEmployeeFullName(emp)}</Typography>
//                     <Typography variant="caption" color="text.secondary">
//                       {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
//                     </Typography>
//                   </Box>
//                 </Box>
//               ))}
//               {filteredEmployeesBySearch.length === 0 && (
//                 <Box sx={{ p: 3, textAlign: 'center' }}>
//                   <Typography variant="body2" color="text.secondary">No employees found</Typography>
//                 </Box>
//               )}
//             </Box>
//           )}
//         </Paper>

//         {/* Selected Employees Summary */}
//         {form.specificEmployees.length > 0 && (
//           <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: alpha(theme.palette.success.main, 0.02) }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//               <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <CheckCircleIcon color="success" /> Selected Employees ({form.specificEmployees.length})
//               </Typography>
//               <Button size="small" color="error" onClick={() => set('specificEmployees', [])}>
//                 Clear All
//               </Button>
//             </Box>
//             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//               {form.specificEmployees.map(id => {
//                 const emp = employees.find(e => e._id === id);
//                 return emp ? (
//                   <Chip
//                     key={id}
//                     label={`${getEmployeeFullName(emp)} (${getDisplayDepartment(emp.department)})`}
//                     onDelete={() => set('specificEmployees', form.specificEmployees.filter(i => i !== id))}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 ) : null;
//               })}
//             </Box>
//           </Paper>
//         )}

//         {form.specificEmployees.length === 0 && (
//           <Alert severity="info" sx={{ borderRadius: 2, mt: 2 }}>
//             <Typography variant="body2" fontWeight={500}>No employees selected yet</Typography>
//             <Typography variant="caption" color="text.secondary">
//               Use the filters above to select employees by department/designation, or search for individual employees
//             </Typography>
//           </Alert>
//         )}
//       </motion.div>
//     );
//   };

//   const STEP_RENDERERS = [renderStep1, renderStep2, renderStep3, renderStep4];

//   return (
//     <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
//       {/* Header */}
//       <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', position: 'sticky', top: 0, zIndex: 10 }}>
//         <Container maxWidth="xl" sx={{ py: 2 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
//             <Box>
//               <Breadcrumbs separator={<KeyboardArrowRight fontSize="small" />} sx={{ mb: 1 }}>
//                 <MuiLink component="button" onClick={() => router.push('/dashboard')} underline="hover" color="inherit">Dashboard</MuiLink>
//                 <MuiLink component="button" onClick={() => router.push('/dashboard/corporate/benefitPolicy')} underline="hover" color="inherit">Benefits</MuiLink>
//                 <Typography color="text.primary" fontWeight={500}>Create Policy</Typography>
//               </Breadcrumbs>
//               <Typography variant="h4" fontWeight={700}>Create Benefit Policy</Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Configure a new reward or allowance policy for your employees</Typography>
//             </Box>
//             <Box sx={{ display: 'flex', gap: 1.5 }}>
//               <Button variant="outlined" startIcon={<Preview />} onClick={() => setPreviewOpen(true)} sx={{ borderRadius: 2 }}>Preview</Button>
//               <Button variant="outlined" color="error" onClick={() => router.push('/dashboard/corporate/benefitPolicy')} sx={{ borderRadius: 2 }}>Cancel</Button>
//             </Box>
//           </Box>
//         </Container>
//       </Box>

//       <Container maxWidth="xl" sx={{ py: 4 }}>
//         <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//           {STEPS.map((label, index) => (
//             <Step key={label} completed={completedSteps.has(index)}>
//               <StepLabel>{label}</StepLabel>
//             </Step>
//           ))}
//         </Stepper>

//         <Paper elevation={0} sx={{ borderRadius: 4, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden', mb: 4 }}>
//           <Box sx={{ p: 4 }}>
//             <AnimatePresence mode="wait">{STEP_RENDERERS[activeStep]()}</AnimatePresence>
//             {showValidation && !isStepValid(activeStep) && <Alert severity="warning" sx={{ mt: 3, borderRadius: 2 }}>Please fill in all required fields before proceeding.</Alert>}
//           </Box>

//           <Box sx={{ p: 3, bgcolor: alpha(theme.palette.primary.main, 0.02), borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0} sx={{ borderRadius: 2, px: 3 }}>Back</Button>
//             <Typography variant="caption" color="text.secondary">Step {activeStep + 1} of {STEPS.length}</Typography>
//             {activeStep === STEPS.length - 1 ? (
//               <Button 
//                 variant="contained" 
//                 startIcon={submitting || apiLoading ? <CircularProgress size={20} /> : <Save />} 
//                 onClick={handleSubmit} 
//                 disabled={submitting || apiLoading} 
//                 sx={{ borderRadius: 2, px: 4, py: 1, background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.success.dark})` }}
//               >
//                 {submitting || apiLoading ? 'Creating Policy...' : 'Create Policy'}
//               </Button>
//             ) : (
//               <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ borderRadius: 2, px: 4 }}>Next</Button>
//             )}
//           </Box>
//         </Paper>

//         <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.04), border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`, borderRadius: 3 }}>
//           <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
//             <HelpOutline color="info" />
//             <Box>
//               <Typography variant="subtitle2" fontWeight={600} gutterBottom>Need help creating policies?</Typography>
//               <Typography variant="body2" color="text.secondary">Policies define how and when employees receive benefits. You can set up manual, scheduled, event-based, or condition-based triggers.</Typography>
//             </Box>
//           </CardContent>
//         </Card>
//       </Container>

//       <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
//         <DialogTitle sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Preview color="primary" />
//             <Typography variant="h6" fontWeight={600}>Policy Preview</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent dividers>
//           <Grid container spacing={2}>
//             {[
//               { label: 'Policy Type', value: POLICY_TYPES.find(p => p.value === form.policyType)?.label },
//               { label: 'Benefit Type', value: form.benefitType },
//               { label: 'Name', value: form.policyName },
//               { label: 'Reward Type', value: REWARD_TYPES.find(r => r.value === form.rewardType)?.label },
//               { label: 'Amount', value: `${form.currency} ${form.disbursementAmount || '0'}` },
//               { label: 'Applicability', value: APPLICABILITY_TYPES.find(a => a.value === form.applicabilityType)?.label },
//               { label: 'Status', value: form.isActive ? 'Active' : 'Inactive' },
//             ].map(item => (
//               <Grid size={{ xs: 6 }} key={item.label}>
//                 <Typography variant="caption" color="text.secondary">{item.label}</Typography>
//                 <Typography variant="body2" fontWeight={600}>{item.value || '—'}</Typography>
//               </Grid>
//             ))}
//           </Grid>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setPreviewOpen(false)}>Close</Button>
//         </DialogActions>
//       </Dialog>

//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={() => setSnackbar(s => ({ ...s, open: false }))} 
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert severity={snackbar.severity} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }



// app/dashboard/corporate/benefitPolicy/create/page.tsx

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
import { useRouter } from 'next/navigation';
import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
import { CreatePolicyDTO } from '@/app/types/benefitPolicy.types';

// ─── Types ────────────────────────────────────────────────────────

interface PolicyForm {
  policyType: string;
  benefitType: string;
  policyName: string;
  description: string;
  document: File | null;
  triggerConfig: {
    type: string;
    schedule?: any;
    event?: any;
    condition?: any;
  };
  allowanceCycle: string;
  customCycleDays: string;
  startDate: string;
  endDate: string;
  expiryDays: string;
  hasExpiry: boolean;
  rewardType: string;
  disbursementAmount: string;
  perCycleAmount: string;
  maxRedemptionAmount: string;
  currency: string;
  voucherList: string[];
  applicabilityType: 'all' | 'department' | 'designation' | 'specific';
  departments: string[];
  designations: string[];
  specificEmployees: string[];
  notifyOnCreation: boolean;
  notifyOnDisbursement: boolean;
  notifyOnExpiry: boolean;
  notificationChannels: string[];
  benefitDetails: string;
  termsAndConditions: string;
  autoRenew: boolean;
  requireApproval: boolean;
  approverRole: string;
  isActive: boolean;
}

interface Department {
  _id: string;
  name: string;
  code?: string;
  description?: string;
}

interface Designation {
  _id: string;
  name: string;
  level?: number;
  description?: string;
}

interface Employee {
  _id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  department?: Department | string;
  designation?: Designation | string;
  avatar?: string;
  employeeId?: string;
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
  recognition: ['Birthday Reward', 'Festival Bonus', 'Performance Award', 'Peer Recognition', 'Team Award'],
  custom: ['Custom Benefit'],
};

const REWARD_TYPES = [
  { value: 'points', label: 'Points', icon: <Stars />, color: '#f59e0b', desc: 'Redeemable reward points' },
  { value: 'coins', label: 'Coins', icon: <MonetizationOn />, color: '#10b981', desc: 'Internal currency coins' },
  { value: 'voucher', label: 'Voucher', icon: <LocalOffer />, color: '#3b82f6', desc: 'Brand gift vouchers' },
  { value: 'cash', label: 'Cash', icon: <AccountBalanceWallet />, color: '#8b5cf6', desc: 'Direct bank transfer' },
  { value: 'coupon', label: 'Coupon Code', icon: <ConfirmationNumber />, color: '#ef4444', desc: 'Discount coupon codes' },
];

const APPLICABILITY_TYPES = [
  { value: 'all', label: 'All Employees', icon: <Groups />, desc: 'Every employee gets this benefit' },
  { value: 'department', label: 'By Department', icon: <Business />, desc: 'Specific departments only' },
  { value: 'designation', label: 'By Designation', icon: <WorkspacePremium />, desc: 'Specific designations/roles only' },
  { value: 'specific', label: 'Specific Employees', icon: <Person />, desc: 'Handpick individual employees' },
];

const STEPS = ['Policy Identity', 'Trigger Setup', 'Reward Setup', 'Applicability'];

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

export default function CreateBenefitPolicyPage() {
  const theme = useTheme();
  const router = useRouter();
  const { createPolicy, loading: apiLoading } = useBenefitPolicy();
  
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // API Data States
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // UI States
  const [showValidation, setShowValidation] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // State for Step 4 - Applicability
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [selectedDesignation, setSelectedDesignation] = useState<string>('');
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [showEmployeeList, setShowEmployeeList] = useState(false);
  const [selectAllFiltered, setSelectAllFiltered] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [form, setForm] = useState<PolicyForm>({
    policyType: '',
    benefitType: '',
    policyName: '',
    description: '',
    document: null,
    triggerConfig: { type: 'manual' },
    allowanceCycle: '',
    customCycleDays: '',
    startDate: '',
    endDate: '',
    expiryDays: '',
    hasExpiry: false,
    rewardType: '',
    disbursementAmount: '',
    perCycleAmount: '',
    maxRedemptionAmount: '',
    currency: 'INR',
    voucherList: [],
    applicabilityType: 'all',
    departments: [],
    designations: [],
    specificEmployees: [],
    notifyOnCreation: true,
    notifyOnDisbursement: true,
    notifyOnExpiry: true,
    notificationChannels: ['email', 'in_app'],
    benefitDetails: '',
    termsAndConditions: '',
    autoRenew: false,
    requireApproval: false,
    approverRole: '',
    isActive: true,
  });

  const set = (key: keyof PolicyForm, value: any) => {
    if (key === 'triggerConfig') {
      setForm(f => ({ ...f, triggerConfig: value }));
    } else {
      setForm(f => ({ ...f, [key]: value }));
    }
  };

  // Helper functions
  const getEmployeeFullName = (emp: Employee) => {
    if (emp.firstName && emp.lastName) return `${emp.firstName} ${emp.lastName}`;
    if (emp.name) return emp.name;
    return 'Unknown';
  };

  const getUniqueDepartments = () => {
    const deptMap = new Map();
    employees.forEach(emp => {
      if (emp.department) {
        let deptId, deptName;
        if (typeof emp.department === 'object') {
          deptId = emp.department._id;
          deptName = emp.department.name;
        } else {
          deptId = emp.department;
          deptName = emp.department;
        }
        if (!deptMap.has(deptId)) {
          deptMap.set(deptId, { _id: deptId, name: deptName });
        }
      }
    });
    return Array.from(deptMap.values());
  };

  const getDesignationsForDepartment = () => {
    if (!selectedDepartment) return [];
    const desigMap = new Map();
    employees.forEach(emp => {
      if (emp.department) {
        let empDeptId = typeof emp.department === 'object' ? emp.department._id : emp.department;
        if (empDeptId === selectedDepartment && emp.designation) {
          let desigId = typeof emp.designation === 'object' ? emp.designation._id : emp.designation;
          let desigName = typeof emp.designation === 'object' ? emp.designation.name : emp.designation;
          if (!desigMap.has(desigId)) {
            desigMap.set(desigId, { _id: desigId, name: desigName });
          }
        }
      }
    });
    return Array.from(desigMap.values());
  };

  const getFilteredEmployeesList = () => {
    let filtered = employees;
    if (selectedDepartment) {
      filtered = filtered.filter(emp => {
        if (!emp.department) return false;
        const empDeptId = typeof emp.department === 'object' ? emp.department._id : emp.department;
        return empDeptId === selectedDepartment;
      });
    }
    if (selectedDesignation) {
      filtered = filtered.filter(emp => {
        if (!emp.designation) return false;
        const empDesigId = typeof emp.designation === 'object' ? emp.designation._id : emp.designation;
        return empDesigId === selectedDesignation;
      });
    }
    return filtered;
  };

  const getDepartmentName = (deptId: string) => {
    const dept = getUniqueDepartments().find(d => d._id === deptId);
    return dept?.name || 'Unknown';
  };

  const getDesignationName = (desigId: string) => {
    const desig = getDesignationsForDepartment().find(d => d._id === desigId);
    return desig?.name || 'Unknown';
  };

  const getDisplayDepartment = (dept: any) => {
    if (!dept) return 'No Dept';
    if (typeof dept === 'object') return dept.name;
    return dept;
  };

  const getDisplayDesignation = (desig: any) => {
    if (!desig) return 'No Designation';
    if (typeof desig === 'object') return desig.name;
    return desig;
  };

  useEffect(() => {
    const filtered = getFilteredEmployeesList();
    setFilteredEmployees(filtered);
    setShowEmployeeList(filtered.length > 0);
    setSelectAllFiltered(false);
  }, [selectedDepartment, selectedDesignation, employees]);

  useEffect(() => {
    const filteredIds = filteredEmployees.map(emp => emp._id);
    const allSelected = filteredIds.length > 0 && filteredIds.every(id => form.specificEmployees.includes(id));
    setSelectAllFiltered(allSelected);
  }, [form.specificEmployees, filteredEmployees]);

  const handleSelectAllFiltered = () => {
    if (selectAllFiltered) {
      const filteredIds = filteredEmployees.map(emp => emp._id);
      set('specificEmployees', form.specificEmployees.filter(id => !filteredIds.includes(id)));
    } else {
      const filteredIds = filteredEmployees.map(emp => emp._id);
      const newSelection = [...new Set([...form.specificEmployees, ...filteredIds])];
      set('specificEmployees', newSelection);
    }
    setSelectAllFiltered(!selectAllFiltered);
  };

  const handleClearAll = () => {
    setSelectedDepartment('');
    setSelectedDesignation('');
    set('specificEmployees', []);
    setSelectAllFiltered(false);
  };

  const filteredEmployeesBySearch = employees.filter(emp => {
    const empName = getEmployeeFullName(emp).toLowerCase();
    const empEmail = emp.email?.toLowerCase() || '';
    const empDept = getDisplayDepartment(emp.department).toLowerCase();
    const empDesig = getDisplayDesignation(emp.designation).toLowerCase();
    const search = searchTerm.toLowerCase();
    return empName.includes(search) || empEmail.includes(search) || empDept.includes(search) || empDesig.includes(search);
  });

  const uniqueDepartmentsList = getUniqueDepartments();
  const designationsForSelectedDept = getDesignationsForDepartment();

  // ─── API Calls ─────────────────────────────────────────────────────

  const fetchDepartments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to fetch departments');
      const data = await response.json();
      const departmentsData = data.data || data.departments || data;
      setDepartments(Array.isArray(departmentsData) ? departmentsData : []);
    } catch (error) {
      console.error('Error fetching departments:', error);
      setSnackbar({ open: true, message: 'Failed to load departments', severity: 'error' });
    }
  };

  const fetchDesignations = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/designations`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to fetch designations');
      const data = await response.json();
      const designationsData = data.data || data.designations || data;
      setDesignations(Array.isArray(designationsData) ? designationsData : []);
    } catch (error) {
      console.error('Error fetching designations:', error);
      setSnackbar({ open: true, message: 'Failed to load designations', severity: 'error' });
    }
  };

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to fetch employees');
      const data = await response.json();
      const employeesData = data.data || data.employees || data;
      setEmployees(Array.isArray(employeesData) ? employeesData : []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setSnackbar({ open: true, message: 'Failed to load employees', severity: 'error' });
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoadingData(true);
      await Promise.all([fetchDepartments(), fetchDesignations(), fetchEmployees()]);
      setLoadingData(false);
    };
    loadData();
  }, []);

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

  // ✅ CORRECTED - This ONLY creates the policy template, NO wallet deduction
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
        applicableAll: form.applicabilityType === 'all',
        applicableDepartments: form.applicabilityType === 'department' ? form.departments : undefined,
        applicableRoles: form.applicabilityType === 'designation' ? form.designations : undefined,
        scheduleType: form.policyType === 'one_time' ? 'one_time' : 
                      form.policyType === 'recurring' ? 'monthly' : 'on_event',
        triggerEvent: form.triggerConfig.type === 'event' ? form.triggerConfig.event : undefined,
        validFrom: form.startDate ? new Date(form.startDate) : new Date(),
        validTo: form.endDate ? new Date(form.endDate) : new Date('2099-12-31'),
        totalBudget: form.disbursementAmount ? parseFloat(form.disbursementAmount) * (form.specificEmployees.length || 1) : undefined,
        notifications: { email: form.notifyOnCreation || form.notifyOnDisbursement, inApp: true },
        status: form.isActive ? 'active' : 'draft',
        autoDisburse: form.triggerConfig.type === 'schedule',
      };

      // ✅ This ONLY creates the policy template - NO money deducted!
      await createPolicy(submitData);
      
      setSnackbar({ 
        open: true, 
        message: 'Benefit policy created successfully! To give benefits, click "Disburse" on the policy card.', 
        severity: 'success' 
      });
      setTimeout(() => router.push('/dashboard/corporate/benefitPolicy'), 2000);
    } catch (error: any) {
      console.error('Create policy error:', error);
      setSnackbar({ open: true, message: error.message || 'Failed to create policy', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0: return !!form.policyType && !!form.policyName;
      case 1: return !!form.triggerConfig.type;
      case 2: return !!form.rewardType && !!form.disbursementAmount && parseFloat(form.disbursementAmount) > 0;
      case 3: return true;
      default: return true;
    }
  };

  // ─── Step Renderers ──────────────────────────────────────────────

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

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>Policy Document <Typography component="span" variant="caption" color="text.secondary">(Optional)</Typography></Typography>
                <Box onDragOver={(e) => { e.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)} onDrop={(e) => { e.preventDefault(); setDragActive(false); const file = e.dataTransfer.files[0]; if (file) set('document', file); }} sx={{ border: `2px ${dragActive ? 'solid' : 'dashed'} ${form.document ? theme.palette.success.main : dragActive ? theme.palette.primary.main : theme.palette.divider}`, borderRadius: 3, p: 2, bgcolor: form.document ? alpha(theme.palette.success.main, 0.04) : dragActive ? alpha(theme.palette.primary.main, 0.04) : alpha(theme.palette.primary.main, 0.02), cursor: 'pointer' }} component="label">
                  <input type="file" hidden accept=".pdf,.doc,.docx" onChange={e => set('document', e.target.files?.[0] || null)} />
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: form.document ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.primary.main, 0.1), color: form.document ? theme.palette.success.main : theme.palette.primary.main, width: 48, height: 48 }}>{form.document ? <Check /> : <Upload />}</Avatar>
                      <Box>{form.document ? (<><Typography variant="body2" fontWeight={600} color="success.main">{form.document.name}</Typography><Typography variant="caption" color="text.secondary">{(form.document.size / 1024 / 1024).toFixed(2)} MB • Click to replace</Typography></>) : (<><Typography variant="body2" fontWeight={500}>Upload Policy Document</Typography><Typography variant="caption" color="text.secondary">Drag & drop or click to upload</Typography></>)}</Box>
                    </Box>
                    {form.document && (<IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); set('document', null); }}><Delete fontSize="small" /></IconButton>)}
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>Maximum file size: 5MB. Supported formats: PDF, DOC, DOCX</Typography>
              </Grid>
            </Grid>
          </motion.div>
        )}
      </Box>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Trigger Setup</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Define when this benefit should be triggered</Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Select the trigger type for this policy. You can choose manual, scheduled, event-based, or condition-based triggers.
      </Alert>

      <FormControl fullWidth>
        <InputLabel>Trigger Type</InputLabel>
        <Select
          value={form.triggerConfig.type}
          label="Trigger Type"
          onChange={(e) => set('triggerConfig', { ...form.triggerConfig, type: e.target.value })}
        >
          <MenuItem value="manual">Manual - Admin triggers manually</MenuItem>
          <MenuItem value="schedule">Scheduled - Recurring schedule</MenuItem>
          <MenuItem value="event">Event-Based - Triggered by events</MenuItem>
          <MenuItem value="condition">Condition-Based - Triggered when conditions are met</MenuItem>
          <MenuItem value="api">API - External system triggers</MenuItem>
        </Select>
      </FormControl>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField label="Policy Start Date" type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField label="Policy End Date" type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} fullWidth InputLabelProps={{ shrink: true }} helperText="Leave empty for indefinite" />
        </Grid>
      </Grid>
    </motion.div>
  );

  const renderStep3 = () => (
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
          ⚡ This is a policy template. No money will be deducted now. You will disburse benefits later from the policies list.
        </Typography>
      </Alert>
    </motion.div>
  );

  const renderStep4 = () => {
    if (loadingData) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <CircularProgress />
        </Box>
      );
    }

    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>Who Gets This Benefit?</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Filter employees by department and designation, or search for specific employees
        </Typography>

        {/* Filter Section */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterList color="primary" /> Filter Employees
          </Typography>
          
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={selectedDepartment}
                  label="Department"
                  onChange={(e) => { setSelectedDepartment(e.target.value); setSelectedDesignation(''); }}
                >
                  <MenuItem value="">All Departments</MenuItem>
                  {uniqueDepartmentsList.map((dept) => (
                    <MenuItem key={dept._id} value={dept._id}>{dept.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth disabled={!selectedDepartment}>
                <InputLabel>Designation</InputLabel>
                <Select
                  value={selectedDesignation}
                  label="Designation"
                  onChange={(e) => setSelectedDesignation(e.target.value)}
                >
                  <MenuItem value="">All Designations</MenuItem>
                  {designationsForSelectedDept.map((desig) => (
                    <MenuItem key={desig._id} value={desig._id}>{desig.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {(selectedDepartment || selectedDesignation) && (
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="caption" color="text.secondary">Active Filters:</Typography>
              {selectedDepartment && <Chip label={`Department: ${getDepartmentName(selectedDepartment)}`} size="small" onDelete={() => setSelectedDepartment('')} />}
              {selectedDesignation && <Chip label={`Designation: ${getDesignationName(selectedDesignation)}`} size="small" onDelete={() => setSelectedDesignation('')} />}
              <Button size="small" onClick={handleClearAll} color="error">Clear All Filters</Button>
            </Box>
          )}
        </Paper>

        {/* Employee List Section */}
        {showEmployeeList && (
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Person color="primary" /> Employees
                <Chip label={`${filteredEmployees.length} employee${filteredEmployees.length !== 1 ? 's' : ''}`} size="small" color="primary" variant="outlined" />
              </Typography>
              {filteredEmployees.length > 0 && (
                <Button size="small" variant={selectAllFiltered ? "contained" : "outlined"} onClick={handleSelectAllFiltered} color={selectAllFiltered ? "success" : "primary"}>
                  {selectAllFiltered ? "Deselect All" : "Select All"}
                </Button>
              )}
            </Box>

            <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
              {selectedDepartment && !selectedDesignation && `Showing all employees in ${getDepartmentName(selectedDepartment)} department`}
              {selectedDepartment && selectedDesignation && `Showing ${getDesignationName(selectedDesignation)}s in ${getDepartmentName(selectedDepartment)} department`}
              {!selectedDepartment && !selectedDesignation && 'Showing all employees (no filters applied)'}
            </Typography>
            
            <Box sx={{ maxHeight: 400, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
              {filteredEmployees.map((emp) => (
                <Box
                  key={emp._id}
                  onClick={() => {
                    const exists = form.specificEmployees.includes(emp._id);
                    set('specificEmployees', exists ? form.specificEmployees.filter(id => id !== emp._id) : [...form.specificEmployees, emp._id]);
                  }}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    cursor: 'pointer',
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                    '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
                  }}
                >
                  <Checkbox checked={form.specificEmployees.includes(emp._id)} onChange={() => {}} sx={{ p: 0 }} />
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
                    {getEmployeeFullName(emp).charAt(0) || 'U'}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={500}>{getEmployeeFullName(emp)}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
                    </Typography>
                  </Box>
                  <Chip label={getDisplayDepartment(emp.department)} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                  <Chip label={getDisplayDesignation(emp.designation)} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                </Box>
              ))}
              {filteredEmployees.length === 0 && (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">No employees found matching the selected filters</Typography>
                </Box>
              )}
            </Box>
          </Paper>
        )}

        {/* Individual Employee Search Section */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SearchIcon color="primary" /> Search & Select Individual Employees
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
            Search for employees by name, email, department, or designation
          </Typography>
          
          <TextField
            placeholder="Search employees by name, email, department, or designation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            fullWidth
            size="small"
            sx={{ mb: 2 }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
          />
          
          {searchTerm && (
            <Box sx={{ maxHeight: 300, overflowY: 'auto', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
              {filteredEmployeesBySearch.map((emp) => (
                <Box
                  key={emp._id}
                  onClick={() => {
                    const exists = form.specificEmployees.includes(emp._id);
                    set('specificEmployees', exists ? form.specificEmployees.filter(id => id !== emp._id) : [...form.specificEmployees, emp._id]);
                  }}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    cursor: 'pointer',
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    bgcolor: form.specificEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                    '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
                  }}
                >
                  <Checkbox checked={form.specificEmployees.includes(emp._id)} onChange={() => {}} sx={{ p: 0 }} />
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main' }}>
                    {getEmployeeFullName(emp).charAt(0) || 'U'}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={500}>{getEmployeeFullName(emp)}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {emp.email} • {getDisplayDepartment(emp.department)} • {getDisplayDesignation(emp.designation)}
                    </Typography>
                  </Box>
                </Box>
              ))}
              {filteredEmployeesBySearch.length === 0 && (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">No employees found</Typography>
                </Box>
              )}
            </Box>
          )}
        </Paper>

        {/* Selected Employees Summary */}
        {form.specificEmployees.length > 0 && (
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: alpha(theme.palette.success.main, 0.02) }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckCircleIcon color="success" /> Selected Employees ({form.specificEmployees.length})
              </Typography>
              <Button size="small" color="error" onClick={() => set('specificEmployees', [])}>Clear All</Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {form.specificEmployees.map(id => {
                const emp = employees.find(e => e._id === id);
                return emp ? (
                  <Chip
                    key={id}
                    label={`${getEmployeeFullName(emp)} (${getDisplayDepartment(emp.department)})`}
                    onDelete={() => set('specificEmployees', form.specificEmployees.filter(i => i !== id))}
                    color="primary"
                    variant="outlined"
                  />
                ) : null;
              })}
            </Box>
          </Paper>
        )}
      </motion.div>
    );
  };

  const STEP_RENDERERS = [renderStep1, renderStep2, renderStep3, renderStep4];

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
                <Typography color="text.primary" fontWeight={500}>Create Policy</Typography>
              </Breadcrumbs>
              <Typography variant="h4" fontWeight={700}>Create Benefit Policy</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Create a policy template. Benefits will be disbursed later from the policies list.</Typography>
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
                {submitting || apiLoading ? 'Creating Policy...' : 'Create Policy Template'}
              </Button>
            ) : (
              <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ borderRadius: 2, px: 4 }}>Next</Button>
            )}
          </Box>
        </Paper>

        <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.04), border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`, borderRadius: 3 }}>
          <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <HelpOutline color="info" />
            <Box>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>How Benefit Policies Work</Typography>
              <Typography variant="body2" color="text.secondary">
                1. Create a policy template here (no money deducted)<br />
                2. Go to Benefit Policies list<br />
                3. Click "Disburse" on any active policy to give benefits to employees<br />
                4. Money will be deducted from your corporate wallet and points added to employees
              </Typography>
            </Box>
          </CardContent>
        </Card>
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
              { label: 'Amount', value: `${form.currency} ${form.disbursementAmount || '0'}` },
              { label: 'Applicability', value: APPLICABILITY_TYPES.find(a => a.value === form.applicabilityType)?.label },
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