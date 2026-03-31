// 'use client';

// import React, { useState, useEffect } from 'react';
// import {
//     Box,
//     Button,
//     Card,
//     CardContent,
//     Typography,
//     TextField,
//     InputAdornment,
//     IconButton,
//     Chip,
//     Avatar,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper,
//     Grid,
//     FormControl,
//     InputLabel,
//     Select,
//     MenuItem,
//     Drawer,
//     Divider,
//     Stack,
//     Switch,
//     FormControlLabel,
//     Alert,
//     Snackbar,
//     LinearProgress,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     useTheme,
//     alpha,
//     Tab,
//     Tabs,
//     Checkbox,
//     Radio,
//     RadioGroup,
//     FormLabel,
//     Autocomplete,
//     Tooltip,
//     Stepper,
//     Step,
//     StepLabel,
//     List,
//     ListItem,
//     ListItemText,
//     ListItemAvatar,
//     Collapse,
//     Badge,
// } from '@mui/material';
// import {
//     Add as AddIcon,
//     Edit as EditIcon,
//     Delete as DeleteIcon,
//     CloudUpload as UploadIcon,
//     Download as DownloadIcon,
//     Search as SearchIcon,
//     FilterList as FilterIcon,
//     Business as BusinessIcon,
//     People as PeopleIcon,
//     AttachMoney as MoneyIcon,
//     CalendarToday as CalendarIcon,
//     Notifications as NotificationIcon,
//     Receipt as ReceiptIcon,
//     CardGiftcard as GiftIcon,
//     EmojiEvents as RewardIcon,
//     TrendingUp as TrendingIcon,
//     LocalOffer as OfferIcon,
//     Schedule as ScheduleIcon,
//     Group as GroupIcon,
//     Person as PersonIcon,
//     FileCopy as FileCopyIcon,
//     Print as PrintIcon,
//     Close as CloseIcon,
//     CheckCircle as CheckCircleIcon,
//     Warning as WarningIcon,
//     Cancel as CancelIcon,
//     Email as EmailIcon,
//     Message as MessageIcon,
//     Inventory as InventoryIcon,
//     Redeem as RedeemIcon,
// } from '@mui/icons-material';
// import { motion } from 'framer-motion';
// import CreateBenefitPolicyPage from './create/page';
// import { useRouter } from 'next/navigation';

// // Types
// interface BenefitPolicy {
//     id: string;
//     type: string;
//     name: string;
//     title: string;
//     document?: string;
//     duration: string;
//     rewardType: string;
//     disbursementAmount: number;
//     perCycleAmount: number;
//     applicableDepartments: string[];
//     applicableRoles: string[];
//     applicableAll: boolean;
//     amount: number;
//     notifications: {
//         email: boolean;
//         inApp: boolean;
//         sms?: boolean;
//     };
//     validFrom: string;
//     validTo: string;
//     expiryDate: string;
//     transactionDetails: string;
//     benefitsDetails: string;
//     reverseBenefit: boolean;
//     vouchers: string[];
//     recognition: {
//         enabled: boolean;
//         type: 'birthday' | 'performance' | 'event' | 'custom';
//         recipients: 'single' | 'group';
//         message: string;
//         scheduleDate?: string;
//     };
//     status: 'active' | 'inactive' | 'expired';
//     totalAssigned?: number;
//     totalRedeemed?: number;
// }

// interface Voucher {
//     id: string;
//     name: string;
//     type: string;
//     value: number;
//     expiryDate: string;
//     partner: string;
//     image?: string;
// }

// interface ReverseBenefitData {
//     policyId: string;
//     employeeIds: string[];
//     reason: string;
//     reverseDate: string;
// }

// // Mock Data
// const mockPolicies: BenefitPolicy[] = [
//     {
//         id: '1',
//         type: 'joining_bonus',
//         name: 'Joining Bonus 2024',
//         title: 'Welcome to the Team!',
//         duration: 'one_time',
//         rewardType: 'points',
//         disbursementAmount: 5000,
//         perCycleAmount: 0,
//         applicableDepartments: ['Engineering', 'Product'],
//         applicableRoles: ['Senior Developer', 'Team Lead'],
//         applicableAll: false,
//         amount: 5000,
//         notifications: { email: true, inApp: true },
//         validFrom: '2024-01-01',
//         validTo: '2024-12-31',
//         expiryDate: '2025-12-31',
//         transactionDetails: 'One-time joining bonus for new employees',
//         benefitsDetails: 'Welcome gift points for new joiners',
//         reverseBenefit: true,
//         vouchers: ['Amazon Gift Card', 'Flipkart Voucher'],
//         recognition: {
//             enabled: true,
//             type: 'performance',
//             recipients: 'single',
//             message: 'Welcome to the team! We are excited to have you.',
//         },
//         status: 'active',
//         totalAssigned: 45,
//         totalRedeemed: 32,
//     },
//     {
//         id: '2',
//         type: 'annual_bonus',
//         name: 'Annual Performance Bonus 2024',
//         title: 'Year End Recognition',
//         duration: 'annual',
//         rewardType: 'cash',
//         disbursementAmount: 25000,
//         perCycleAmount: 25000,
//         applicableDepartments: [],
//         applicableRoles: [],
//         applicableAll: true,
//         amount: 25000,
//         notifications: { email: true, inApp: true },
//         validFrom: '2024-01-01',
//         validTo: '2024-12-31',
//         expiryDate: '2025-03-31',
//         transactionDetails: 'Annual performance bonus based on yearly appraisal',
//         benefitsDetails: 'Reward for outstanding performance throughout the year',
//         reverseBenefit: false,
//         vouchers: [],
//         recognition: {
//             enabled: true,
//             type: 'performance',
//             recipients: 'single',
//             message: 'Congratulations on your outstanding performance this year!',
//         },
//         status: 'active',
//         totalAssigned: 156,
//         totalRedeemed: 140,
//     },
// ];

// const mockVouchers: Voucher[] = [
//     { id: '1', name: 'Amazon Gift Card', type: 'e-commerce', value: 500, expiryDate: '2025-12-31', partner: 'Amazon' },
//     { id: '2', name: 'Flipkart Voucher', type: 'e-commerce', value: 500, expiryDate: '2025-12-31', partner: 'Flipkart' },
//     { id: '3', name: 'Swiggy Voucher', type: 'food', value: 250, expiryDate: '2025-06-30', partner: 'Swiggy' },
//     { id: '4', name: 'Zomato Voucher', type: 'food', value: 250, expiryDate: '2025-06-30', partner: 'Zomato' },
//     { id: '5', name: 'BookMyShow Voucher', type: 'entertainment', value: 500, expiryDate: '2025-12-31', partner: 'BookMyShow' },
// ];

// const benefitTypes = [
//     { value: 'terms_conditions', label: 'Terms & Conditions', icon: <FileCopyIcon />, color: '#6366f1' },
//     { value: 'instant_bonus', label: 'Instant Bonus', icon: <GiftIcon />, color: '#10b981' },
//     { value: 'joining_bonus', label: 'Joining Bonus', icon: <TrendingIcon />, color: '#f59e0b' },
//     { value: 'annual_bonus', label: 'Annual Bonus', icon: <MoneyIcon />, color: '#ef4444' },
//     { value: 'performance_bonus', label: 'Performance Bonus', icon: <RewardIcon />, color: '#8b5cf6' },
//     { value: 'referral_bonus', label: 'Referral Bonus', icon: <PeopleIcon />, color: '#ec489a' },
//     { value: 'festival_bonus', label: 'Festival Bonus', icon: <OfferIcon />, color: '#14b8a6' },
//     { value: 'retention_bonus', label: 'Retention Bonus', icon: <ScheduleIcon />, color: '#f97316' },
// ];

// const durations = [
//     { value: 'monthly', label: 'Monthly' },
//     { value: 'quarterly', label: 'Quarterly' },
//     { value: 'half_yearly', label: 'Half Yearly' },
//     { value: 'annual', label: 'Annual' },
//     { value: 'one_time', label: 'One Time' },
//     { value: 'on_birthday', label: 'On Birthday' },
//     { value: 'on_anniversary', label: 'On Anniversary' },
// ];

// const rewardTypes = [
//     { value: 'points', label: 'Reward Points', icon: <RewardIcon /> },
//     { value: 'voucher', label: 'Gift Voucher', icon: <GiftIcon /> },
//     { value: 'cash', label: 'Cash Bonus', icon: <MoneyIcon /> },
//     { value: 'gift', label: 'Physical Gift', icon: <GiftIcon /> },
// ];

// const departments = [
//     'Engineering', 'Product', 'Design', 'Marketing', 'Sales',
//     'Human Resources', 'Finance', 'Operations', 'Customer Support', 'Legal'
// ];

// const roles = [
//     'Executive', 'Senior Executive', 'Team Lead', 'Manager',
//     'Senior Manager', 'Director', 'VP', 'C-Level', 'Intern'
// ];

// // Benefit Policy Form Component
// function BenefitPolicyForm({ open, onClose, policy, onSave }: any) {
//     const theme = useTheme();
//     const [activeStep, setActiveStep] = useState(0);
//     const [formData, setFormData] = useState<any>(policy || {
//         id: '',
//         type: '',
//         name: '',
//         title: '',
//         duration: 'one_time',
//         rewardType: 'points',
//         disbursementAmount: 0,
//         perCycleAmount: 0,
//         applicableDepartments: [],
//         applicableRoles: [],
//         applicableAll: true,
//         amount: 0,
//         notifications: { email: true, inApp: true },
//         validFrom: '',
//         validTo: '',
//         expiryDate: '',
//         transactionDetails: '',
//         benefitsDetails: '',
//         reverseBenefit: false,
//         vouchers: [],
//         recognition: {
//             enabled: false,
//             type: 'performance',
//             recipients: 'single',
//             message: '',
//         },
//         status: 'active',
//     });

//     const steps = ['Basic Info', 'Amount & Duration', 'Applicability & Vouchers', 'Recognition & Notifications'];

//     const handleSave = () => {
//         onSave(formData);
//         onClose();
//     };

//     return (
//         <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}>
//             <Box sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`, p: 3, color: 'white' }}>
//                 <DialogTitle sx={{ p: 0, mb: 1, color: 'white' }}>{policy ? 'Edit Benefit Policy' : 'Create Benefit Policy'}</DialogTitle>
//                 <Typography variant="body2" sx={{ opacity: 0.9 }}>Configure reward and benefit policies for your employees</Typography>
//             </Box>

//             <Box sx={{ px: 3, pt: 2 }}>
//                 <Stepper activeStep={activeStep}>
//                     {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step>))}
//                 </Stepper>
//             </Box>

//             <DialogContent sx={{ overflowY: 'auto', maxHeight: '60vh' }}>
//                 {activeStep === 0 && (
//                     <Grid container spacing={3}>
//                         <Grid size={12}>
//                             <Typography variant="subtitle1" fontWeight={600}>Basic Information</Typography>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormControl fullWidth>
//                                 <InputLabel>Policy Type *</InputLabel>
//                                 <Select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
//                                     {benefitTypes.map((type) => (<MenuItem key={type.value} value={type.value}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>{type.icon}<span>{type.label}</span></Box></MenuItem>))}
//                                 </Select>
//                             </FormControl>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Policy Name *" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} fullWidth required />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Policy Title *" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} fullWidth required placeholder="e.g., Travel Allowance, Performance Bonus" />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <Button variant="outlined" component="label" startIcon={<UploadIcon />} fullWidth sx={{ height: 56 }}>Upload Document<input type="file" hidden accept=".pdf,.doc,.docx" /></Button>
//                         </Grid>
//                         <Grid size={12}>
//                             <TextField label="Benefit Details" value={formData.benefitsDetails} onChange={(e) => setFormData({ ...formData, benefitsDetails: e.target.value })} fullWidth multiline rows={3} placeholder="Describe the benefit details..." />
//                         </Grid>
//                     </Grid>
//                 )}

//                 {activeStep === 1 && (
//                     <Grid container spacing={3}>
//                         <Grid size={12}><Typography variant="subtitle1" fontWeight={600}>Amount & Duration</Typography></Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormControl fullWidth><InputLabel>Duration *</InputLabel><Select value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })}>{durations.map((d) => (<MenuItem key={d.value} value={d.value}>{d.label}</MenuItem>))}</Select></FormControl>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormControl fullWidth><InputLabel>Reward Type *</InputLabel><Select value={formData.rewardType} onChange={(e) => setFormData({ ...formData, rewardType: e.target.value })}>{rewardTypes.map((r) => (<MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>))}</Select></FormControl>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Total Amount" type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })} fullWidth InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Disbursement Amount" type="number" value={formData.disbursementAmount} onChange={(e) => setFormData({ ...formData, disbursementAmount: parseFloat(e.target.value) })} fullWidth InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} helperText="Amount per disbursement" />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Valid From" type="date" value={formData.validFrom} onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })} InputLabelProps={{ shrink: true }} fullWidth />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Valid To" type="date" value={formData.validTo} onChange={(e) => setFormData({ ...formData, validTo: e.target.value })} InputLabelProps={{ shrink: true }} fullWidth />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <TextField label="Expiry Date" type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} InputLabelProps={{ shrink: true }} fullWidth helperText="Points/Vouchers expiry date" />
//                         </Grid>
//                     </Grid>
//                 )}

//                 {activeStep === 2 && (
//                     <Grid container spacing={3}>
//                         <Grid size={12}><Typography variant="subtitle1" fontWeight={600}>Applicability</Typography></Grid>
//                         <Grid size={12}>
//                             <FormControlLabel control={<Checkbox checked={formData.applicableAll} onChange={(e) => setFormData({ ...formData, applicableAll: e.target.checked })} />} label="Applicable to All Employees" />
//                         </Grid>
//                         {!formData.applicableAll && (
//                             <>
//                                 <Grid size={{ xs: 12, md: 6 }}>
//                                     <Autocomplete multiple options={departments} value={formData.applicableDepartments} onChange={(e, newValue) => setFormData({ ...formData, applicableDepartments: newValue })} renderInput={(params) => <TextField {...params} label="Departments" placeholder="Select departments" />} />
//                                 </Grid>
//                                 <Grid size={{ xs: 12, md: 6 }}>
//                                     <Autocomplete multiple options={roles} value={formData.applicableRoles} onChange={(e, newValue) => setFormData({ ...formData, applicableRoles: newValue })} renderInput={(params) => <TextField {...params} label="Roles" placeholder="Select roles" />} />
//                                 </Grid>
//                             </>
//                         )}
//                         <Grid size={12}><Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}>Vouchers (if applicable)</Typography></Grid>
//                         <Grid size={12}>
//                             <Autocomplete multiple options={mockVouchers.map(v => v.name)} value={formData.vouchers} onChange={(e, newValue) => setFormData({ ...formData, vouchers: newValue })} renderInput={(params) => <TextField {...params} label="Available Vouchers" placeholder="Select vouchers" />} />
//                         </Grid>
//                         <Grid size={12}>
//                             <FormControlLabel control={<Checkbox checked={formData.reverseBenefit} onChange={(e) => setFormData({ ...formData, reverseBenefit: e.target.checked })} />} label="Enable Reverse Benefit (Bulk cancellation/reversal)" />
//                         </Grid>
//                     </Grid>
//                 )}

//                 {activeStep === 3 && (
//                     <Grid container spacing={3}>
//                         <Grid size={12}><Typography variant="subtitle1" fontWeight={600}>Recognition</Typography></Grid>
//                         <Grid size={12}>
//                             <FormControlLabel control={<Checkbox checked={formData.recognition.enabled} onChange={(e) => setFormData({ ...formData, recognition: { ...formData.recognition, enabled: e.target.checked } })} />} label="Enable Recognition" />
//                         </Grid>
//                         {formData.recognition.enabled && (
//                             <>
//                                 <Grid size={{ xs: 12, md: 6 }}>
//                                     <FormControl fullWidth><InputLabel>Recognition Type</InputLabel><Select value={formData.recognition.type} onChange={(e) => setFormData({ ...formData, recognition: { ...formData.recognition, type: e.target.value } })}><MenuItem value="birthday">Birthday Greeting</MenuItem><MenuItem value="performance">Performance Recognition</MenuItem><MenuItem value="event">Event Based</MenuItem><MenuItem value="custom">Custom</MenuItem></Select></FormControl>
//                                 </Grid>
//                                 <Grid size={{ xs: 12, md: 6 }}>
//                                     <FormControl fullWidth><InputLabel>Recipients</InputLabel><Select value={formData.recognition.recipients} onChange={(e) => setFormData({ ...formData, recognition: { ...formData.recognition, recipients: e.target.value } })}><MenuItem value="single">Single Employee</MenuItem><MenuItem value="group">Group / Team</MenuItem></Select></FormControl>
//                                 </Grid>
//                                 <Grid size={12}>
//                                     <TextField label="Recognition Message" value={formData.recognition.message} onChange={(e) => setFormData({ ...formData, recognition: { ...formData.recognition, message: e.target.value } })} fullWidth multiline rows={2} placeholder="e.g., Congratulations on your outstanding performance!" />
//                                 </Grid>
//                             </>
//                         )}
//                         <Grid size={12}><Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}>Notifications</Typography></Grid>
//                         <Grid size={12}>
//                             <FormControlLabel control={<Checkbox checked={formData.notifications.email} onChange={(e) => setFormData({ ...formData, notifications: { ...formData.notifications, email: e.target.checked } })} />} label={<><EmailIcon sx={{ mr: 1, fontSize: 20 }} />Email Notification</>} />
//                             <FormControlLabel control={<Checkbox checked={formData.notifications.inApp} onChange={(e) => setFormData({ ...formData, notifications: { ...formData.notifications, inApp: e.target.checked } })} />} label={<><MessageIcon sx={{ mr: 1, fontSize: 20 }} />In-App Notification</>} />
//                         </Grid>
//                         <Grid size={12}>
//                             <TextField label="Transaction Details" value={formData.transactionDetails} onChange={(e) => setFormData({ ...formData, transactionDetails: e.target.value })} fullWidth multiline rows={2} placeholder="Enter transaction details..." />
//                         </Grid>
//                     </Grid>
//                 )}
//             </DialogContent>

//             <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
//                 <Button onClick={onClose} variant="outlined">Cancel</Button>
//                 <Box sx={{ flex: 1 }} />
//                 <Button onClick={() => setActiveStep((prev) => prev - 1)} disabled={activeStep === 0} variant="outlined">Back</Button>
//                 {activeStep === steps.length - 1 ? (
//                     <Button variant="contained" onClick={handleSave}>Save Policy</Button>
//                 ) : (
//                     <Button variant="contained" onClick={() => setActiveStep((prev) => prev + 1)}>Next</Button>
//                 )}
//             </DialogActions>
//         </Dialog>
//     );
// }

// // Reverse Benefit Dialog
// function ReverseBenefitDialog({ open, onClose, policy, onReverse }: any) {
//     const [employeeIds, setEmployeeIds] = useState<string[]>([]);
//     const [reason, setReason] = useState('');
//     const [reverseDate, setReverseDate] = useState('');

//     const handleReverse = () => {
//         onReverse({ policyId: policy.id, employeeIds, reason, reverseDate });
//         onClose();
//     };

//     return (
//         <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
//             <DialogTitle>Reverse Benefit - {policy?.name}</DialogTitle>
//             <DialogContent>
//                 <Alert severity="warning" sx={{ mb: 2 }}>This action will reverse the benefit for selected employees. This cannot be undone.</Alert>
//                 <TextField label="Select Employees" fullWidth margin="normal" placeholder="Enter employee IDs separated by commas" value={employeeIds.join(', ')} onChange={(e) => setEmployeeIds(e.target.value.split(',').map(id => id.trim()))} helperText="Example: EMP001, EMP002, EMP003" />
//                 <TextField label="Reason for Reversal" fullWidth margin="normal" multiline rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
//                 <TextField label="Reverse Date" type="date" fullWidth margin="normal" value={reverseDate} onChange={(e) => setReverseDate(e.target.value)} InputLabelProps={{ shrink: true }} />
//             </DialogContent>
//             <DialogActions><Button onClick={onClose}>Cancel</Button><Button variant="contained" color="error" onClick={handleReverse} startIcon={<CancelIcon />}>Reverse Benefit</Button></DialogActions>
//         </Dialog>
//     );
// }

// // Main Component
// export default function BenefitPolicyPage() {
//     const theme = useTheme();
//     const router = useRouter();
//     const [policies, setPolicies] = useState<BenefitPolicy[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [vouchers, setVouchers] = useState<Voucher[]>(mockVouchers);
//     const [openForm, setOpenForm] = useState(false);
//     const [openReverseDialog, setOpenReverseDialog] = useState(false);
//     const [selectedPolicy, setSelectedPolicy] = useState<BenefitPolicy | null>(null);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [selectedType, setSelectedType] = useState('all');
//     const [selectedStatus, setSelectedStatus] = useState('all');
//     const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
//     const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');


//     const handleReverseBenefit = (data: ReverseBenefitData) => {
//         setSnackbar({ open: true, message: `Benefit reversed for ${data.employeeIds.length} employees`, severity: 'info' });
//     };

//     const filteredPolicies = policies.filter(policy => {
//         const matchesSearch = policy.name.toLowerCase().includes(searchQuery.toLowerCase()) || policy.title.toLowerCase().includes(searchQuery.toLowerCase());
//         const matchesType = selectedType === 'all' || policy.type === selectedType;
//         const matchesStatus = selectedStatus === 'all' || policy.status === selectedStatus;
//         return matchesSearch && matchesType && matchesStatus;
//     });

//     const fetchPolicies = async () => {
//         try {
//             setLoading(true);

//             const token = localStorage.getItem("token");

//             const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits`, {
//                 headers: {
//                     "Content-Type": "application/json",
//                     Authorization: `Bearer ${token}`,
//                 },
//             });

//             const data = await res.json();

//             if (data.success) {
//                 setPolicies(
//                     data.data.map((item: any) => ({
//                         ...item,
//                         id: item._id, // map Mongo _id → id
//                     }))
//                 );
//             }
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchPolicies();
//     }, []);

//     const handleSavePolicy = async (policy: BenefitPolicy) => {
//         try {
//             const token = localStorage.getItem("token");

//             const method = policy.id ? "PUT" : "POST";
//             const url = policy.id
//                 ? `${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/${policy.id}`
//                 : `${process.env.NEXT_PUBLIC_SERVER_URL}/benefits`;

//             const res = await fetch(url, {
//                 method,
//                 headers: {
//                     "Content-Type": "application/json",
//                     Authorization: `Bearer ${token}`,
//                 },
//                 body: JSON.stringify({
//                     ...policy,
//                     validFrom: new Date(policy.validFrom),
//                     validTo: new Date(policy.validTo),
//                     expiryDate: new Date(policy.expiryDate),
//                 }),
//             });

//             const data = await res.json();

//             if (data.success) {
//                 setSnackbar({
//                     open: true,
//                     message: policy.id
//                         ? "Policy updated successfully"
//                         : "Policy created successfully",
//                     severity: "success",
//                 });

//                 fetchPolicies();
//             } else {
//                 throw new Error(data.message);
//             }
//         } catch (err: any) {
//             setSnackbar({
//                 open: true,
//                 message: err.message || "Something went wrong",
//                 severity: "error",
//             });
//         }
//     };

//     const handleDeletePolicy = async (id: string) => {
//         try {
//             const token = localStorage.getItem("token");

//             const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/benefits/${id}`, {
//                 method: "DELETE",
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             });

//             const data = await res.json();

//             if (data.success) {
//                 setSnackbar({
//                     open: true,
//                     message: "Policy deleted successfully",
//                     severity: "success",
//                 });

//                 fetchPolicies();
//             }
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     return (
//         <Box sx={{ p: 3 }}>
//             {/* Header */}
//             <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <Box>
//                     <Typography variant="h4" fontWeight="600">Benefit Policies</Typography>
//                     <Typography variant="body1" color="text.secondary">Manage employee benefits, bonuses, and recognition policies</Typography>
//                 </Box>
//                 <Button variant="contained" startIcon={<AddIcon />} onClick={() => { router.push('/dashboard/corporate/benefitPolicy/create')}}>Create Policy</Button>
//             </Box>

//             {/* Stats Cards */}
//             <Grid container spacing={3} sx={{ mb: 4 }}>
//                 <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//                     <Card sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}><CardContent><Typography variant="h3" fontWeight="700">{policies.length}</Typography><Typography variant="body2">Total Policies</Typography></CardContent></Card>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//                     <Card sx={{ bgcolor: alpha(theme.palette.success.main, 0.1) }}><CardContent><Typography variant="h3" fontWeight="700">{policies.filter(p => p.status === 'active').length}</Typography><Typography variant="body2">Active Policies</Typography></CardContent></Card>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//                     <Card sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1) }}><CardContent><Typography variant="h3" fontWeight="700">{policies.reduce((sum, p) => sum + (p.totalAssigned || 0), 0)}</Typography><Typography variant="body2">Total Assigned</Typography></CardContent></Card>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//                     <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.1) }}><CardContent><Typography variant="h3" fontWeight="700">{policies.reduce((sum, p) => sum + (p.totalRedeemed || 0), 0)}</Typography><Typography variant="body2">Total Redeemed</Typography></CardContent></Card>
//                 </Grid>
//             </Grid>

//             {/* Search & Filters */}
//             <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//                 <TextField placeholder="Search policies..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ flex: 1, minWidth: 300 }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
//                 <FormControl sx={{ minWidth: 180 }}><InputLabel>Benefit Type</InputLabel><Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>{benefitTypes.map(type => (<MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>))}</Select></FormControl>
//                 <FormControl sx={{ minWidth: 130 }}><InputLabel>Status</InputLabel><Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}><MenuItem value="all">All</MenuItem><MenuItem value="active">Active</MenuItem><MenuItem value="inactive">Inactive</MenuItem><MenuItem value="expired">Expired</MenuItem></Select></FormControl>
//                 <Box sx={{ display: 'flex', gap: 1 }}><Button size="small" variant={viewMode === 'grid' ? 'contained' : 'outlined'} onClick={() => setViewMode('grid')}>Grid</Button><Button size="small" variant={viewMode === 'table' ? 'contained' : 'outlined'} onClick={() => setViewMode('table')}>Table</Button></Box>
//             </Box>

//             {loading && <LinearProgress sx={{ mb: 2 }} />}

//             {/* Policies Grid View */}
//             {viewMode === 'grid' && (
//                 <Grid container spacing={3}>
//                     {filteredPolicies.map((policy) => {
//                         const benefitType = benefitTypes.find(t => t.value === policy.type);
//                         return (
//                             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={policy.id}>
//                                 <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
//                                     <Card sx={{ height: '100%', borderRadius: 3, position: 'relative', overflow: 'visible' }}>
//                                         <Box sx={{ position: 'absolute', top: 12, right: 12 }}><Chip label={policy.status} size="small" color={policy.status === 'active' ? 'success' : policy.status === 'inactive' ? 'default' : 'warning'} /></Box>
//                                         <CardContent>
//                                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
//                                                 <Avatar sx={{ bgcolor: alpha(benefitType?.color || theme.palette.primary.main, 0.1), color: benefitType?.color || theme.palette.primary.main }}>{benefitType?.icon}</Avatar>
//                                                 <Box><Typography variant="h6" fontWeight="600">{policy.name}</Typography><Typography variant="caption" color="text.secondary">{benefitType?.label}</Typography></Box>
//                                             </Box>
//                                             <Typography variant="body2" color="text.primary" fontWeight="500" sx={{ mb: 1 }}>{policy.title}</Typography>
//                                             <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}><Chip label={durations.find(d => d.value === policy.duration)?.label} size="small" variant="outlined" /><Chip label={rewardTypes.find(r => r.value === policy.rewardType)?.label} size="small" variant="outlined" /><Chip label={`₹${policy.amount}`} size="small" color="primary" /></Box>
//                                             <Divider sx={{ my: 1.5 }} />
//                                             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                                                 <Box><Typography variant="caption" color="text.secondary">Assigned</Typography><Typography variant="body2" fontWeight="600">{policy.totalAssigned || 0}</Typography></Box>
//                                                 <Box><Typography variant="caption" color="text.secondary">Redeemed</Typography><Typography variant="body2" fontWeight="600">{policy.totalRedeemed || 0}</Typography></Box>
//                                                 {policy.recognition.enabled && <Tooltip title="Recognition Enabled"><RewardIcon fontSize="small" color="primary" /></Tooltip>}
//                                             </Box>
//                                             <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
//                                                 <Button size="small" startIcon={<EditIcon />} onClick={() => { setSelectedPolicy(policy); setOpenForm(true); }}>Edit</Button>
//                                                 {policy.reverseBenefit && <Button size="small" startIcon={<CancelIcon />} color="warning" onClick={() => { setSelectedPolicy(policy); setOpenReverseDialog(true); }}>Reverse</Button>}
//                                                 <Button size="small" startIcon={<DeleteIcon />} color="error" onClick={() => handleDeletePolicy(policy.id)}>Delete</Button>
//                                             </Box>
//                                         </CardContent>
//                                     </Card>
//                                 </motion.div>
//                             </Grid>
//                         );
//                     })}
//                 </Grid>
//             )}

//             {/* Policies Table View */}
//             {viewMode === 'table' && (
//                 <TableContainer component={Paper}>
//                     <Table><TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}><TableRow><TableCell>Policy</TableCell><TableCell>Type</TableCell><TableCell>Duration</TableCell><TableCell>Amount</TableCell><TableCell>Recognition</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
//                         <TableBody>{filteredPolicies.map((policy) => (<TableRow key={policy.id} hover><TableCell><Typography fontWeight="500">{policy.name}</Typography><Typography variant="caption" color="text.secondary">{policy.title}</Typography></TableCell><TableCell><Chip label={benefitTypes.find(t => t.value === policy.type)?.label} size="small" /></TableCell><TableCell>{durations.find(d => d.value === policy.duration)?.label}</TableCell><TableCell>₹{policy.amount}</TableCell><TableCell>{policy.recognition.enabled ? <Chip label="Enabled" size="small" color="success" /> : '—'}</TableCell><TableCell><Chip label={policy.status} size="small" color={policy.status === 'active' ? 'success' : 'default'} /></TableCell><TableCell align="right"><IconButton size="small" onClick={() => { setSelectedPolicy(policy); setOpenForm(true); }}><EditIcon /></IconButton><IconButton size="small" color="error" onClick={() => handleDeletePolicy(policy.id)}><DeleteIcon /></IconButton></TableCell></TableRow>))}</TableBody>
//                     </Table>
//                 </TableContainer>
//             )}

//             {selectedPolicy && <ReverseBenefitDialog open={openReverseDialog} onClose={() => setOpenReverseDialog(false)} policy={selectedPolicy} onReverse={handleReverseBenefit} />}
//             <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}><Alert severity={snackbar.severity as any}>{snackbar.message}</Alert></Snackbar>
//         </Box>
//     );
// }




// app/dashboard/corporate/benefitPolicy/page.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBenefitPolicy } from '@/app/hooks/useBenefitPolicy';
import { useEmployees } from '@/app/hooks/useEmployees';
import {
  Box, Button, Card, CardContent, Typography, TextField,
  InputAdornment, IconButton, Chip, Avatar, Grid, FormControl,
  InputLabel, Select, MenuItem, Alert, Snackbar, LinearProgress,
  useTheme, alpha, Tooltip, CircularProgress, Dialog,
  DialogTitle, DialogContent, DialogActions, Autocomplete,
  Paper, Divider,
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Search as SearchIcon, Redeem as RedeemIcon,
  Close as CloseIcon, CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const benefitTypes = [
  { value: 'joining_bonus', label: 'Joining Bonus', color: '#f59e0b' },
  { value: 'annual_bonus', label: 'Annual Bonus', color: '#ef4444' },
  { value: 'performance_bonus', label: 'Performance Bonus', color: '#8b5cf6' },
  { value: 'referral_bonus', label: 'Referral Bonus', color: '#ec489a' },
  { value: 'festival_bonus', label: 'Festival Bonus', color: '#14b8a6' },
  { value: 'retention_bonus', label: 'Retention Bonus', color: '#f97316' },
  { value: 'custom', label: 'Custom', color: '#6366f1' },
];

export default function BenefitPolicyPage() {
  const theme = useTheme();
  const router = useRouter();
  const { policies, stats, loading, error, fetchPolicies, fetchStats, deletePolicy, disburseBenefit } = useBenefitPolicy();
  const { employees, fetchEmployees } = useEmployees();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  
  // Disburse Dialog State
  const [disburseDialogOpen, setDisburseDialogOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
  const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);
  const [disburseNotes, setDisburseNotes] = useState('');
  const [disbursing, setDisbursing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([
      fetchPolicies(),
      fetchStats(),
      fetchEmployees(),
    ]);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this policy?')) {
      try {
        await deletePolicy(id);
        setSnackbar({ open: true, message: 'Policy deleted successfully', severity: 'success' });
      } catch (err: any) {
        setSnackbar({ open: true, message: err.message, severity: 'error' });
      }
    }
  };

  const handleDisburse = async () => {
    if (!selectedPolicy || selectedEmployees.length === 0) {
      setSnackbar({ open: true, message: 'Please select employees', severity: 'error' });
      return;
    }

    setDisbursing(true);
    try {
      const employeeIds = selectedEmployees.map(emp => emp._id);
      await disburseBenefit(selectedPolicy._id, employeeIds, disburseNotes);
      
      setSnackbar({ 
        open: true, 
        message: `✅ Successfully disbursed to ${selectedEmployees.length} employee(s)! Wallet balance updated.`, 
        severity: 'success' 
      });
      
      setDisburseDialogOpen(false);
      setSelectedPolicy(null);
      setSelectedEmployees([]);
      setDisburseNotes('');
      
      // Refresh data to show updated stats and wallet balance
      await loadData();
      
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message || 'Failed to disburse', severity: 'error' });
    } finally {
      setDisbursing(false);
    }
  };

  const openDisburseDialog = (policy: any) => {
    setSelectedPolicy(policy);
    setSelectedEmployees([]);
    setDisburseNotes('');
    setDisburseDialogOpen(true);
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          policy.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || policy.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || policy.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="600">Benefit Policies</Typography>
          <Typography variant="body1" color="text.secondary">
            Create policies and disburse benefits to employees
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
          sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` }}
        >
          Create Policy
        </Button>
      </Box>

      {/* Stats Cards */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.totalPolicies || 0}</Typography>
                <Typography variant="body2">Total Policies</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.activePolicies || 0}</Typography>
                <Typography variant="body2">Active Policies</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{stats.totalAssigned?.toLocaleString() || 0}</Typography>
                <Typography variant="body2">Total Assigned</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h3" fontWeight="700">{formatCurrency(stats.totalBudget || 0)}</Typography>
                <Typography variant="body2">Total Budget</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Search & Filters */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search policies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flex: 1, minWidth: 300 }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
            endAdornment: searchQuery && (
              <IconButton size="small" onClick={() => setSearchQuery('')}>
                <CloseIcon />
              </IconButton>
            ),
          }}
        />
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Benefit Type</InputLabel>
          <Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <MenuItem value="all">All Types</MenuItem>
            {benefitTypes.map(type => (
              <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 130 }}>
          <InputLabel>Status</InputLabel>
          <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="expired">Expired</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && <LinearProgress sx={{ mb: 2 }} />}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Policies Grid */}
      {!loading && filteredPolicies.length === 0 ? (
        <Card sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
          <Typography variant="h6" color="text.secondary">No policies found</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push('/dashboard/corporate/benefitPolicy/create')}
            sx={{ mt: 2 }}
          >
            Create your first policy
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {filteredPolicies.map((policy) => {
            const benefitType = benefitTypes.find(t => t.value === policy.type);
            const isActive = policy.status === 'active';
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={policy._id}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card sx={{ height: '100%', borderRadius: 3, position: 'relative' }}>
                    <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                      <Chip
                        label={policy.status}
                        size="small"
                        color={policy.status === 'active' ? 'success' : policy.status === 'draft' ? 'default' : 'warning'}
                      />
                    </Box>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Avatar sx={{ bgcolor: alpha(benefitType?.color || theme.palette.primary.main, 0.1), color: benefitType?.color || theme.palette.primary.main }}>
                          <RedeemIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight="600">{policy.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{benefitType?.label}</Typography>
                        </Box>
                      </Box>
                      <Typography variant="body2" fontWeight="500" sx={{ mb: 1 }}>{policy.title}</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                        <Chip label={policy.scheduleType?.replace('_', ' ')} size="small" variant="outlined" />
                        <Chip label={policy.rewardType} size="small" variant="outlined" />
                        <Chip label={`${policy.amount} ${policy.rewardType === 'points' ? 'pts' : formatCurrency(policy.amount)}`} size="small" color="primary" />
                      </Box>
                      <Divider sx={{ my: 1.5 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box>
                          <Typography variant="caption" color="text.secondary">Assigned</Typography>
                          <Typography variant="body2" fontWeight="600">{policy.totalAssigned || 0}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">Redeemed</Typography>
                          <Typography variant="body2" fontWeight="600">{policy.totalRedeemed || 0}</Typography>
                        </Box>
                        <Tooltip title="Valid Until">
                          <Chip
                            label={new Date(policy.validTo).toLocaleDateString()}
                            size="small"
                            variant="outlined"
                          />
                        </Tooltip>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => router.push(`/dashboard/corporate/benefitPolicy/edit/${policy._id}`)}
                        >
                          Edit
                        </Button>
                        {isActive && (
                          <Button
                            size="small"
                            startIcon={<RedeemIcon />}
                            color="success"
                            onClick={() => openDisburseDialog(policy)}
                          >
                            Disburse
                          </Button>
                        )}
                        <Button
                          size="small"
                          startIcon={<DeleteIcon />}
                          color="error"
                          onClick={() => handleDelete(policy._id)}
                        >
                          Delete
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Disburse Dialog */}
      <Dialog open={disburseDialogOpen} onClose={() => setDisburseDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <RedeemIcon color="success" />
            <Typography variant="h6">Disburse Benefit</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
            <Typography variant="body2">
              <strong>Policy:</strong> {selectedPolicy?.name}<br />
              <strong>Amount per employee:</strong> {selectedPolicy?.amount} {selectedPolicy?.rewardType === 'points' ? 'points' : formatCurrency(selectedPolicy?.amount)}<br />
              <strong>This will deduct from your corporate wallet.</strong>
            </Typography>
          </Alert>

          <Typography variant="subtitle2" gutterBottom>Select Employees *</Typography>
          <Autocomplete
            multiple
            options={employees}
            getOptionLabel={(option) => `${option.firstName} ${option.lastName} (${option.email})`}
            value={selectedEmployees}
            onChange={(_, newValue) => setSelectedEmployees(newValue)}
            renderInput={(params) => (
              <TextField {...params} placeholder="Search employees..." />
            )}
            sx={{ mb: 3 }}
          />

          <TextField
            label="Notes (Optional)"
            value={disburseNotes}
            onChange={(e) => setDisburseNotes(e.target.value)}
            fullWidth
            multiline
            rows={2}
            placeholder="Add notes about this disbursement..."
            sx={{ mb: 3 }}
          />

          {selectedEmployees.length > 0 && selectedPolicy && (
            <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Disbursement Summary</Typography>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Typography variant="caption" color="text.secondary">Employees</Typography>
                  <Typography variant="body1" fontWeight={600}>{selectedEmployees.length}</Typography>
                </Grid>
                <Grid size={6}>
                  <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                  <Typography variant="body1" fontWeight={600} color="error.main">
                    {selectedPolicy.rewardType === 'points' 
                      ? `${selectedPolicy.amount * selectedEmployees.length} points`
                      : formatCurrency(selectedPolicy.amount * selectedEmployees.length)
                    }
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDisburseDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleDisburse}
            disabled={selectedEmployees.length === 0 || disbursing}
            startIcon={disbursing ? <CircularProgress size={20} /> : <RedeemIcon />}
            color="success"
          >
            {disbursing ? 'Disbursing...' : 'Confirm Disbursement'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}