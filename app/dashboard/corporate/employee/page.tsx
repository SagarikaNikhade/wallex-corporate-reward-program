// 'use client';

// import React, { useState, useEffect } from 'react';
// import dynamic from 'next/dynamic';
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Chip,
//   Avatar,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
//   Paper,
//   Grid,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Drawer,
//   Divider,
//   Stack,
//   Menu,
//   ListItemIcon,
//   ListItemText,
//   Alert,
//   Snackbar,
//   LinearProgress,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   useTheme,
//   alpha,
//   Tab,
//   Tabs,
//   FormControlLabel,
//   FormGroup,
//   Checkbox,
//   Autocomplete,
//   Tooltip,
//   Stepper,
//   Step,
//   StepLabel,
//   CircularProgress
// } from '@mui/material';
// import {
//   Search as SearchIcon,
//   FilterList as FilterIcon,
//   Add as AddIcon,
//   CloudUpload as ImportIcon,
//   CloudDownload as ExportIcon,
//   MoreVert as MoreIcon,
//   Edit as EditIcon,
//   Delete as DeleteIcon,
//   Visibility as ViewIcon,
//   Email as EmailIcon,
//   Phone as PhoneIcon,
//   Work as WorkIcon,
//   LocationOn as LocationIcon,
//   FileUpload as FileUploadIcon,
//   Download as DownloadIcon,
//   Close as CloseIcon,
//   ArrowUpward as ImportUpIcon,
//   CheckCircle as CheckCircleIcon,
//   Description as DescriptionIcon,
//   FolderZip as FolderZipIcon,
//   Person as PersonIcon,
//   Cake as CakeIcon,
//   Wc as WcIcon,
//   Business as BusinessIcon,
//   CalendarToday as CalendarIcon,
//   Timeline as TimelineIcon,
//   Star as StarIcon,
//   Verified as VerifiedIcon,
//   AccessTime as AccessTimeIcon,
//   Update as UpdateIcon,
//   AssignmentInd as AssignmentIcon,
//   Code as CodeIcon,
//   ContentCopy as ContentCopyIcon,
//   Error,
// } from '@mui/icons-material';
// import { useRouter } from 'next/navigation';
// import { motion } from 'framer-motion';
// import { CSVLink } from 'react-csv';
// import * as XLSX from 'xlsx';
// import { LockIcon, PiggyBank, ShieldAlert } from 'lucide-react';
// import { useEmployees } from '@/app/hooks/useEmployees';
// import { useDepartments } from '@/app/hooks/useDepartments';
// import { useDesignations } from '@/app/hooks/useDesignations';

// // Status options
// const statuses = [
//   { value: 'all', label: 'All Status' },
//   { value: 'active', label: 'Active', color: 'success' },
//   { value: 'inactive', label: 'Inactive', color: 'error' },
//   { value: 'onboarding', label: 'Onboarding', color: 'info' },
//   { value: 'probation', label: 'Probation', color: 'warning' },
//   { value: 'suspended', label: 'Suspended', color: 'warning' },
//   { value: 'pending', label: 'Pending', color: 'warning' },
// ];

// // Tab Panel Component
// interface TabPanelProps {
//   children?: React.ReactNode;
//   index: number;
//   value: number;
// }

// function TabPanel(props: TabPanelProps) {
//   const { children, value, index, ...other } = props;
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`employee-tabpanel-${index}`}
//       aria-labelledby={`employee-tab-${index}`}
//       {...other}
//     >
//       {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
//     </div>
//   );
// }

// // Employee Detail Modal Component
// interface EmployeeDetailModalProps {
//   open: boolean;
//   onClose: () => void;
//   employee: any;
// }

// function EmployeeDetailModal({ open, onClose, employee }: EmployeeDetailModalProps) {
//   const theme = useTheme();
//   if (!employee) return null;

//   const formatDate = (date: string) => {
//     if (!date) return '—';
//     return new Date(date).toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     });
//   };

//   const statusColor: any = {
//     active: 'success',
//     inactive: 'error',
//     pending: 'warning',
//     suspended: 'error',
//     onboarding: 'info',
//     probation: 'warning',
//   };

//   const workModeIcon: any = {
//     onsite: '🏢',
//     remote: '🏠',
//     hybrid: '🔄',
//   };

//   const employeeTypeColor: any = {
//     permanent: 'success',
//     contract: 'info',
//     intern: 'warning',
//     temporary: 'default',
//   };

//   const InfoRow = ({ label, value, icon }: { label: string; value: any; icon?: React.ReactNode }) => (
//     <Box sx={{
//       display: 'flex',
//       py: 1.5,
//       borderBottom: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
//       '&:last-child': { borderBottom: 'none' }
//     }}>
//       <Box sx={{
//         display: 'flex',
//         alignItems: 'center',
//         minWidth: 140,
//         gap: 1,
//         color: theme.palette.text.secondary
//       }}>
//         {icon && <Box sx={{ fontSize: 18, display: 'flex', alignItems: 'center' }}>{icon}</Box>}
//         <Typography variant="body2" fontWeight={500}>
//           {label}
//         </Typography>
//       </Box>
//       <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500, ml: 2 }}>
//         {value || '—'}
//       </Typography>
//     </Box>
//   );

//   const Section = ({ title, icon, children, bgColor }: {
//     title: string;
//     icon: React.ReactNode;
//     children: React.ReactNode;
//     bgColor?: string;
//   }) => (
//     <Card variant="outlined" sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
//       <Box sx={{ p: 1.5, bgcolor: bgColor || alpha(theme.palette.primary.main, 0.05), borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}` }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//           <Box sx={{ color: theme.palette.primary.main }}>{icon}</Box>
//           <Typography variant="subtitle2" fontWeight={700} color="primary">{title}</Typography>
//         </Box>
//       </Box>
//       <Box sx={{ p: 2 }}>{children}</Box>
//     </Card>
//   );

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
//       PaperProps={{ sx: { borderRadius: 4, bgcolor: theme.palette.background.paper, overflow: 'hidden' } }}
//     >
//       <DialogTitle sx={{ p: 0 }}>
//         <Box sx={{ position: 'relative', background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`, p: 3, color: 'white' }}>
//           <IconButton onClick={onClose} size="small" sx={{ position: 'absolute', right: 16, top: 16, color: 'white', bgcolor: alpha('#fff', 0.2) }}>
//             <CloseIcon />
//           </IconButton>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
//             <Avatar sx={{ width: 100, height: 100, bgcolor: alpha('#fff', 0.2), fontSize: 40, fontWeight: 700, border: '4px solid white' }}>
//               {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
//             </Avatar>
//             <Box>
//               <Typography variant="h4" fontWeight={700}>{employee.firstName} {employee.lastName}</Typography>
//               <Typography variant="body1" sx={{ mb: 1, opacity: 0.9 }}>{employee.designation} · {employee.department}</Typography>
//               <Stack direction="row" spacing={1}>
//                 <Chip label={employee.status?.toUpperCase()} color={statusColor[employee.status] || 'default'} size="small" />
//                 <Chip label={employee.employeeId} size="small" variant="outlined" sx={{ bgcolor: alpha('#fff', 0.2), borderColor: alpha('#fff', 0.3), color: 'white' }} />
//                 <Chip label={employee.employeeType?.toUpperCase()} size="small" color={employeeTypeColor[employee.employeeType]} />
//               </Stack>
//             </Box>
//           </Box>
//         </Box>
//       </DialogTitle>

//       <DialogContent sx={{ p: 3, bgcolor: alpha(theme.palette.background.default, 0.4), maxHeight: '70vh', overflowY: 'auto' }}>
//         <Grid container spacing={3}>
//           <Grid size={{ xs: 12, md: 6 }}>
//             <Section title="Personal Information" icon={<PersonIcon fontSize="small" />}>
//               <InfoRow label="Email" value={employee.email} icon={<EmailIcon fontSize="small" />} />
//               <InfoRow label="Phone" value={employee.phone} icon={<PhoneIcon fontSize="small" />} />
//               <InfoRow label="Alternative Phone" value={employee.alternativePhone} />
//               <InfoRow label="Date of Birth" value={employee.dateOfBirth ? formatDate(employee.dateOfBirth) : null} icon={<CakeIcon fontSize="small" />} />
//               <InfoRow label="Gender" value={employee.gender} />
//             </Section>

//             <Section title="Address" icon={<LocationIcon fontSize="small" />}>
//               <InfoRow label="Street" value={employee.currentAddress?.street} />
//               <InfoRow label="City" value={employee.currentAddress?.city} />
//               <InfoRow label="State" value={employee.currentAddress?.state} />
//               <InfoRow label="Postal Code" value={employee.currentAddress?.postalCode} />
//               <InfoRow label="Country" value={employee.currentAddress?.country} />
//             </Section>
//           </Grid>

//           <Grid size={{ xs: 12, md: 6 }}>
//             <Section title="Professional Information" icon={<WorkIcon fontSize="small" />}>
//               <InfoRow label="Company Code" value={employee.companyCode} />
//               <InfoRow label="Department" value={employee.department} />
//               <InfoRow label="Designation" value={employee.designation} />
//               <InfoRow label="Position" value={employee.position} />
//               <InfoRow label="Employment Type" value={employee.employeeType} />
//               <InfoRow label="Joining Date" value={employee.joiningDate ? formatDate(employee.joiningDate) : null} />
//               <InfoRow label="Experience" value={employee.experience ? `${employee.experience} years` : null} />
//               <InfoRow label="Reporting Manager" value={employee.reportingManager} />
//               <InfoRow label="Work Location" value={employee.workLocation} />
//               <InfoRow label="Work Mode" value={employee.workMode} />
//             </Section>

//             <Section title="Rewards & Points" icon={<StarIcon fontSize="small" />}>
//               <InfoRow label="Total Points" value={employee.totalPoints} />
//               <InfoRow label="Available Points" value={employee.availablePoints} />
//               <InfoRow label="Redeemed Points" value={employee.redeemedPoints} />
//             </Section>

//             <Section title="Account Status" icon={<LockIcon fontSize="small" />}>
//               <InfoRow label="Status" value={employee.status} />
//               <InfoRow label="Email Verified" value={employee.isVerified ? 'Yes' : 'No'} icon={<VerifiedIcon fontSize="small" />} />
//             </Section>
//           </Grid>

//           {employee.skills?.length > 0 && (
//             <Grid size={12}>
//               <Section title="Skills & Expertise" icon={<CodeIcon fontSize="small" />}>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                   {employee.skills.map((skill: string, index: number) => (
//                     <Chip key={index} label={skill} size="medium" variant="outlined" color="primary" />
//                   ))}
//                 </Box>
//               </Section>
//             </Grid>
//           )}
//         </Grid>

//         <Card variant="outlined" sx={{ mt: 3, p: 2, borderRadius: 3 }}>
//           <Stack direction="row" spacing={3} flexWrap="wrap">
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <BusinessIcon fontSize="small" color="action" />
//               <Typography variant="caption">Company Code: <strong>{employee.companyCode}</strong></Typography>
//             </Box>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <VerifiedIcon fontSize="small" color={employee.isVerified ? 'success' : 'disabled'} />
//               <Typography variant="caption">Verified: <strong>{employee.isVerified ? 'Yes' : 'No'}</strong></Typography>
//             </Box>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <AccessTimeIcon fontSize="small" color="action" />
//               <Typography variant="caption">Created: <strong>{employee.createdAt ? formatDate(employee.createdAt) : '—'}</strong></Typography>
//             </Box>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <UpdateIcon fontSize="small" color="action" />
//               <Typography variant="caption">Updated: <strong>{employee.updatedAt ? formatDate(employee.updatedAt) : '—'}</strong></Typography>
//             </Box>
//           </Stack>
//         </Card>
//       </DialogContent>

//       <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
//         <Button onClick={onClose} variant="outlined">Close</Button>
//       </DialogActions>
//     </Dialog>
//   );
// }

// export default function EmployeesPage() {
//   const theme = useTheme();
//   const router = useRouter();
//   const [fetchLoading, setFetchLoading] = useState(true);
//   const [fetchError, setFetchError] = useState<string | null>(null);

//   // ✅ Use hooks instead of direct state
//   const { 
//     employees, 
//     loading: employeesLoading, 
//     error: employeesError,
//     fetchEmployees,
//     addEmployee,
//     updateEmployee,
//     deleteEmployee,
//     bulkDeleteEmployees,
//     exportEmployees,
//     exportSelectedEmployees,
//     bulkImportEmployees
//   } = useEmployees();
  
//   const { 
//     departments, 
//     loading: deptLoading,
//     fetchDepartments 
//   } = useDepartments();
  
//   const { 
//     designations, 
//     loading: desigLoading,
//     fetchDesignations 
//   } = useDesignations();

//   // UI State only (no API calls in these)
//   const [filteredEmployees, setFilteredEmployees] = useState<any[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedDepartment, setSelectedDepartment] = useState('all');
//   const [selectedLocation, setSelectedLocation] = useState('All Locations');
//   const [selectedStatus, setSelectedStatus] = useState('all');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
//   const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
//   const [employeeMenuAnchor, setEmployeeMenuAnchor] = useState<null | HTMLElement>(null);
//   const [addEmployeeDialog, setAddEmployeeDialog] = useState(false);
//   const [importError, setImportError] = useState<string | null>(null);
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
//   const [tabValue, setTabValue] = useState(0);
//   const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
//   const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
//   const [advancedFilters, setAdvancedFilters] = useState({
//     minSalary: '',
//     maxSalary: '',
//     joinDateFrom: '',
//     joinDateTo: '',
//     skills: [] as string[],
//     managers: [] as string[],
//   });
//   const [debouncedSearch, setDebouncedSearch] = useState('');
//   const [activeStep, setActiveStep] = useState(0);
//   const [updateLoading, setUpdateLoading] = useState(false);
//   const [viewModalOpen, setViewModalOpen] = useState(false);
//   const [viewEmployee, setViewEmployee] = useState<any>(null);
//   const [mounted, setMounted] = useState(false);
//   const [createdEmployeeId, setCreatedEmployeeId] = useState<string | null>(null);

//   // Import Dialog States
//   const [importDialog, setImportDialog] = useState(false);
//   const [importFile, setImportFile] = useState<File | null>(null);
//   const [importing, setImporting] = useState(false);
//   const [importProgress, setImportProgress] = useState(0);
//   const [importSuccess, setImportSuccess] = useState(false);
//   const [importPreview, setImportPreview] = useState<any[]>([]);
//   const [importOption, setImportOption] = useState('add');
//   const [importSummary, setImportSummary] = useState<any>(null);
//   const [defaultDepartment, setDefaultDepartment] = useState('');
//   const [defaultDesignation, setDefaultDesignation] = useState('');

//   // Export
//   const [exportFormat, setExportFormat] = useState<'csv' | 'xlsx'>('csv');
//   const [exporting, setExporting] = useState(false);
//   const [exportMenuAnchor, setExportMenuAnchor] = useState<null | HTMLElement>(null);

//   const [tempPasswordDialog, setTempPasswordDialog] = useState({
//     open: false,
//     password: '',
//     employeeName: '',
//     email: '',
//   });

//   // Form Data State
//   const [formData, setFormData] = useState<any>({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     alternativePhone: '',
//     dateOfBirth: '',
//     gender: '',
//     maritalStatus: '',
//     anniversaryDate: '',
//     employeeId: '',
//     designation: '',
//     position: '',
//     department: '',
//     employeeType: 'permanent',
//     joiningDate: '',
//     experience: '',
//     reportingManager: '',
//     workLocation: '',
//     workMode: 'onsite',
//     ctc: '',
//     skills: '',
//     certifications: '',
//     currentAddress: {
//       street: '',
//       city: '',
//       state: '',
//       postalCode: '',
//       country: 'India',
//     },
//     bankAccount: {
//       accountName: '',
//       accountNumber: '',
//       bankName: '',
//       ifscCode: '',
//     },
//     emergencyContact: {
//       name: '',
//       relationship: '',
//       phone: '',
//     },
//     status: 'active',
//     isVerified: false,
//   });

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   // Initialize form data when editing
//   useEffect(() => {
//     if (selectedEmployee && addEmployeeDialog) {
//       setFormData({
//         firstName: selectedEmployee.firstName || '',
//         lastName: selectedEmployee.lastName || '',
//         email: selectedEmployee.email || '',
//         phone: selectedEmployee.phone || '',
//         alternativePhone: selectedEmployee.alternativePhone || '',
//         dateOfBirth: selectedEmployee.dateOfBirth?.split('T')[0] || '',
//         gender: selectedEmployee.gender || '',
//         maritalStatus: selectedEmployee.maritalStatus || '',
//         anniversaryDate: selectedEmployee.anniversaryDate?.split('T')[0] || '',
//         employeeId: selectedEmployee.employeeId || '',
//         designation: selectedEmployee.designation || '',
//         position: selectedEmployee.position || '',
//         department: selectedEmployee.department || '',
//         employeeType: selectedEmployee.employeeType || 'permanent',
//         joiningDate: selectedEmployee.joiningDate?.split('T')[0] || '',
//         experience: selectedEmployee.experience || '',
//         reportingManager: selectedEmployee.reportingManager || '',
//         workLocation: selectedEmployee.workLocation || '',
//         workMode: selectedEmployee.workMode || 'onsite',
//         ctc: selectedEmployee.ctc || '',
//         skills: selectedEmployee.skills?.join(', ') || '',
//         certifications: selectedEmployee.certifications?.map((c: any) => c.name).join(', ') || '',
//         currentAddress: {
//           street: selectedEmployee.currentAddress?.street || '',
//           city: selectedEmployee.currentAddress?.city || '',
//           state: selectedEmployee.currentAddress?.state || '',
//           postalCode: selectedEmployee.currentAddress?.postalCode || '',
//           country: selectedEmployee.currentAddress?.country || 'India',
//         },
//         bankAccount: {
//           accountName: selectedEmployee.bankAccount?.accountName || '',
//           accountNumber: selectedEmployee.bankAccount?.accountNumber || '',
//           bankName: selectedEmployee.bankAccount?.bankName || '',
//           ifscCode: selectedEmployee.bankAccount?.ifscCode || '',
//         },
//         emergencyContact: {
//           name: selectedEmployee.emergencyContact?.name || '',
//           relationship: selectedEmployee.emergencyContact?.relationship || '',
//           phone: selectedEmployee.emergencyContact?.phone || '',
//         },
//         status: selectedEmployee.status || 'active',
//         isVerified: selectedEmployee.isVerified || false,
//       });
//     } else if (addEmployeeDialog && !selectedEmployee) {
//       setFormData({
//         firstName: '',
//         lastName: '',
//         email: '',
//         phone: '',
//         alternativePhone: '',
//         dateOfBirth: '',
//         gender: '',
//         employeeId: '',
//         designation: '',
//         position: '',
//         department: '',
//         employeeType: 'permanent',
//         joiningDate: '',
//         experience: '',
//         reportingManager: '',
//         workLocation: '',
//         workMode: 'onsite',
//         ctc: '',
//         skills: '',
//         certifications: '',
//         currentAddress: {
//           street: '',
//           city: '',
//           state: '',
//           postalCode: '',
//           country: 'India',
//         },
//         bankAccount: {
//           accountName: '',
//           accountNumber: '',
//           bankName: '',
//           ifscCode: '',
//         },
//         emergencyContact: {
//           name: '',
//           relationship: '',
//           phone: '',
//         },
//         status: 'active',
//         isVerified: false,
//       });
//     }
//   }, [selectedEmployee, addEmployeeDialog]);

//   // Debounce search
//   useEffect(() => {
//     const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
//     return () => clearTimeout(timer);
//   }, [searchQuery]);

//   // Fetch data on mount
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       router.push('/login');
//       return;
//     }
    
//     fetchEmployees();
//     fetchDepartments();
//     fetchDesignations();
//   }, []);

//   // Fetch employees when filters change
//   useEffect(() => {
//     fetchEmployees({
//       search: debouncedSearch,
//       department: selectedDepartment !== 'all' ? selectedDepartment : undefined,
//       status: selectedStatus !== 'all' ? selectedStatus : undefined,
//     });
//   }, [debouncedSearch, selectedDepartment, selectedStatus]);

//   // Apply filters to UI
//   useEffect(() => {
//     if (employees.length > 0) {
//       let filtered = [...employees];
//       const tabStatus = getTabStatusFilter();
      
//       if (selectedLocation !== 'All Locations') {
//         filtered = filtered.filter(emp => emp.currentAddress?.city === selectedLocation);
//       }
      
//       if (tabStatus !== 'all') {
//         filtered = filtered.filter(emp => emp.status === tabStatus);
//       }
      
//       setFilteredEmployees(filtered);
//       setPage(0);
//     }
//   }, [employees, selectedLocation, tabValue]);

//   const getTabStatusFilter = () => {
//     switch (tabValue) {
//       case 0: return 'all';
//       case 1: return 'active';
//       case 2: return 'onboarding';
//       case 3: return 'probation';
//       case 4: return 'inactive';
//       default: return 'all';
//     }
//   };

//   const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchQuery(event.target.value);
//   };

//   const handleChangePage = (event: unknown, newPage: number) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   const handleEmployeeMenuOpen = (event: React.MouseEvent<HTMLElement>, employee: any) => {
//     setEmployeeMenuAnchor(event.currentTarget);
//     setSelectedEmployee(employee);
//   };

//   const handleEmployeeMenuClose = () => {
//     setEmployeeMenuAnchor(null);
//   };

//   const handleViewEmployee = () => {
//     if (selectedEmployee) {
//       setViewEmployee(selectedEmployee);
//       setViewModalOpen(true);
//     }
//     handleEmployeeMenuClose();
//   };

//   const handleEditEmployee = () => {
//     if (selectedEmployee) {
//       setAddEmployeeDialog(true);
//     }
//     handleEmployeeMenuClose();
//   };

//   const handleNext = async () => {
//     // Edit mode — just advance through steps
//     if (selectedEmployee) {
//       setActiveStep(prev => prev + 1);
//       return;
//     }

//     // Add mode step 0 — create employee
//     if (activeStep === 0) {
//       setUpdateLoading(true);
//       try {
//         const result = await addEmployee({
//           firstName: formData.firstName,
//           lastName: formData.lastName,
//           email: formData.email,
//           phone: formData.phone,
//           dateOfBirth: formData.dateOfBirth || undefined,
//           gender: formData.gender || undefined,
//           maritalStatus: formData.maritalStatus || undefined,
//           anniversaryDate: formData.anniversaryDate || undefined,
//         });

//         setCreatedEmployeeId(result.data._id);
//         if (result.tempPassword) {
//           setTempPasswordDialog({
//             open: true,
//             password: result.tempPassword,
//             employeeName: `${formData.firstName} ${formData.lastName}`,
//             email: formData.email,
//           });
//         }
//         setActiveStep(prev => prev + 1);

//       } catch (error: any) {
//         setSnackbar({ open: true, message: error.message || 'Failed to create employee', severity: 'error' });
//       } finally {
//         setUpdateLoading(false);
//       }
//       return;
//     }

//     // Add mode steps 1-4 — just advance
//     setActiveStep(prev => prev + 1);
//   };

//   const handleDeleteEmployee = async () => {
//     if (!selectedEmployee) return;
//     handleEmployeeMenuClose();
    
//     try {
//       await deleteEmployee(selectedEmployee._id);
//       setSnackbar({ 
//         open: true, 
//         message: `${selectedEmployee.firstName} ${selectedEmployee.lastName} deleted successfully`, 
//         severity: 'success' 
//       });
//     } catch (error: any) {
//       setSnackbar({ open: true, message: error.message || 'Failed to delete employee', severity: 'error' });
//     }
//   };

//   const handleFormSubmit = async () => {
//     const employeeId = selectedEmployee?._id || createdEmployeeId;

//     if (!employeeId) {
//       setSnackbar({ open: true, message: 'No employee found to update', severity: 'error' });
//       return;
//     }

//     setUpdateLoading(true);
//     try {
//       const finalPayload = {
//         alternativePhone: formData.alternativePhone || undefined,
//         designation: formData.designation,
//         position: formData.position,
//         department: formData.department,
//         employeeType: formData.employeeType,
//         joiningDate: formData.joiningDate,
//         experience: formData.experience ? parseInt(formData.experience) : undefined,
//         reportingManager: formData.reportingManager || undefined,
//         workLocation: formData.workLocation,
//         workMode: formData.workMode,
//         ctc: formData.ctc || undefined,
//         skills: formData.skills
//           ? formData.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
//           : [],
//         certifications: formData.certifications
//           ? formData.certifications.split(',').map((c: string) => c.trim()).filter(Boolean)
//           : [],
//         currentAddress: formData.currentAddress,
//         bankAccount: formData.bankAccount,
//         emergencyContact: formData.emergencyContact,
//         status: formData.status,
//         isVerified: formData.isVerified,
//       };

//       await updateEmployee(employeeId, finalPayload);
      
//       setSnackbar({
//         open: true,
//         message: selectedEmployee ? 'Employee updated successfully' : 'Employee added successfully',
//         severity: 'success',
//       });
      
//       setAddEmployeeDialog(false);
//       setSelectedEmployee(null);
//       setCreatedEmployeeId(null);
//       setActiveStep(0);

//     } catch (error: any) {
//       setSnackbar({ open: true, message: error.message || 'Failed to save employee', severity: 'error' });
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       setImportFile(file);
//       setImportError(null);

//       const reader = new FileReader();
//       reader.onload = (e) => {
//         try {
//           const data = e.target?.result;
//           const fileExtension = file.name.split('.').pop()?.toLowerCase();

//           let json: any[] = [];

//           if (fileExtension === 'csv') {
//             const csvText = data as string;
//             const lines = csvText.split('\n');
//             const headers = lines[0].split(',').map(h => h.trim());

//             json = lines.slice(1)
//               .filter(line => line.trim())
//               .map(line => {
//                 const values = line.split(',').map(v => v.trim());
//                 const row: any = {};
//                 headers.forEach((header, index) => {
//                   row[header] = values[index];
//                 });
//                 return row;
//               });
//           } else {
//             const workbook = XLSX.read(data, { type: 'binary' });
//             const sheetName = workbook.SheetNames[0];
//             const worksheet = workbook.Sheets[sheetName];
//             json = XLSX.utils.sheet_to_json(worksheet);
//           }

//           const validatedPreview = json.slice(0, 5).map(row => ({
//             ...row,
//             _validation: {
//               isValid: row.firstName && row.lastName && row.email && row.phone,
//               errors: []
//             }
//           }));

//           setImportPreview(validatedPreview);

//           if (json.length === 0) {
//             setImportError('No valid data found in file');
//           }

//         } catch (error) {
//           setImportError('Failed to parse file. Please check the format.');
//           console.error('File parse error:', error);
//         }
//       };

//       if (file.name.endsWith('.csv')) {
//         reader.readAsText(file);
//       } else {
//         reader.readAsBinaryString(file);
//       }
//     }
//   };

//   const handleImport = async () => {
//     if (!importFile) return;

//     setImporting(true);
//     setImportProgress(0);

//     try {
//       const result = await bulkImportEmployees(importFile, {
//         importOption,
//         defaultDepartment,
//         defaultDesignation,
//       });

//       setImportProgress(80);
//       setImportSummary({
//         success: result.data.success,
//         failed: result.data.failed,
//         errors: result.data.errors,
//       });
//       setImportProgress(100);
//       setImportSuccess(true);

//       setTimeout(() => {
//         setSnackbar({
//           open: true,
//           message: `Import completed: ${result.data.success} employees imported, ${result.data.failed} failed`,
//           severity: result.data.failed > 0 ? 'warning' : 'success'
//         });
//       }, 1000);

//     } catch (error: any) {
//       console.error('Import error:', error);
//       setImportError(error.message || 'Import failed');
//       setSnackbar({
//         open: true,
//         message: error.message || 'Import failed',
//         severity: 'error'
//       });
//       setImportSuccess(false);
//     } finally {
//       setImporting(false);
//     }
//   };

//   const downloadTemplate = () => {
//     const template = [
//       {
//         firstName: 'John',
//         lastName: 'Doe',
//         email: 'john@example.com',
//         phone: '+1234567890',
//         dateofBirth: '2024-01-01',
//         gender: "male",
//         department: "Engineering",
//         designation: "Software Engineer",
//         position: "Developer",
//         joiningDate: "2024-01-01",
//         workLocation: "New York",
//         workMode: "hybrid",
//         ctc: "75000"
//       }
//     ];
//     const ws = XLSX.utils.json_to_sheet(template);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Template');
//     XLSX.writeFile(wb, 'employee_import_template.xlsx');
//   };

//   const handleExport = async () => {
//     setExporting(true);
//     try {
//       const blob = await exportEmployees(exportFormat, {
//         department: selectedDepartment !== 'all' ? selectedDepartment : undefined,
//         status: getTabStatusFilter() !== 'all' ? getTabStatusFilter() : selectedStatus !== 'all' ? selectedStatus : undefined,
//         search: debouncedSearch || undefined,
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       const date = new Date().toISOString().split('T')[0];
//       const extension = exportFormat === 'xlsx' ? 'xlsx' : 'csv';
//       link.setAttribute('download', `employees_export_${date}.${extension}`);
      
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);

//       setSnackbar({ open: true, message: 'Export completed successfully', severity: 'success' });
//     } catch (error: any) {
//       setSnackbar({ open: true, message: error.message || 'Export failed', severity: 'error' });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const handleExportSelected = async () => {
//     if (selectedEmployees.length === 0) {
//       setSnackbar({ open: true, message: 'No employees selected', severity: 'warning' });
//       return;
//     }

//     setExporting(true);
//     try {
//       const blob = await exportSelectedEmployees(selectedEmployees, exportFormat);
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;

//       const date = new Date().toISOString().split('T')[0];
//       const extension = exportFormat === 'xlsx' ? 'xlsx' : 'csv';
//       link.setAttribute('download', `selected_employees_${date}.${extension}`);

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);

//       setSnackbar({
//         open: true,
//         message: `${selectedEmployees.length} employees exported successfully`,
//         severity: 'success'
//       });

//     } catch (error: any) {
//       setSnackbar({ open: true, message: error.message || 'Export failed', severity: 'error' });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
//     if (event.target.checked) {
//       setSelectedEmployees(getTabFilteredEmployees().map((emp) => emp._id));
//     } else {
//       setSelectedEmployees([]);
//     }
//   };

//   const handleExportMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
//     setExportMenuAnchor(event.currentTarget);
//   };

//   const handleExportMenuClose = () => {
//     setExportMenuAnchor(null);
//   };

//   const handleExportWithFormat = (format: 'csv' | 'xlsx') => {
//     setExportFormat(format);
//     setExportMenuAnchor(null);
//     handleExport();
//   };

//   const handleSelectEmployee = (id: string) => {
//     setSelectedEmployees((prev) => prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id]);
//   };

//   const handleBulkDelete = async () => {
//     if (selectedEmployees.length === 0) return;
    
//     try {
//       await bulkDeleteEmployees(selectedEmployees);
//       setSnackbar({ open: true, message: `${selectedEmployees.length} employees deleted successfully`, severity: 'success' });
//       setSelectedEmployees([]);
//     } catch (error: any) {
//       setSnackbar({ open: true, message: error.message || 'Failed to delete employees', severity: 'error' });
//     }
//   };

//   const resetFilters = () => {
//     setSearchQuery('');
//     setSelectedDepartment('all');
//     setSelectedLocation('All Locations');
//     setSelectedStatus('all');
//     setAdvancedFilters({ minSalary: '', maxSalary: '', joinDateFrom: '', joinDateTo: '', skills: [], managers: [] });
//   };

//   const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
//     setTabValue(newValue);
//     setPage(0);
//   };

//   const getStatusChip = (status: string) => {
//     const statusMap: any = { 
//       active: { color: 'success', label: 'Active' }, 
//       inactive: { color: 'error', label: 'Inactive' }, 
//       onboarding: { color: 'info', label: 'Onboarding' }, 
//       probation: { color: 'warning', label: 'Probation' }, 
//       suspended: { color: 'warning', label: 'Suspended' }, 
//       pending: { color: 'warning', label: 'Pending' } 
//     };
//     return statusMap[status] || { color: 'default', label: status };
//   };

//   const getTabFilteredEmployees = () => {
//     const tabStatus = { 0: 'all', 1: 'active', 2: 'onboarding', 3: 'probation', 4: 'inactive' }[tabValue];
//     return tabStatus === 'all' ? filteredEmployees : filteredEmployees.filter(emp => emp.status === tabStatus);
//   };

//   const downloadErrorReport = () => {
//     if (!importSummary?.errors || importSummary.errors.length === 0) return;

//     const errorReport = importSummary.errors.map((err: any) => ({
//       'Row Number': err.row,
//       'Email': err.email,
//       'Error': err.error
//     }));

//     const ws = XLSX.utils.json_to_sheet(errorReport);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Error Report');
//     XLSX.writeFile(wb, `import_errors_${new Date().toISOString().split('T')[0]}.xlsx`);
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//         <Box>
//           <Typography variant="h4" fontWeight="600">Employees</Typography>
//           <Typography variant="body1" color="text.secondary">Manage your team members and their information</Typography>
//         </Box>
//         <Box sx={{ display: 'flex', gap: 2 }}>
//           <Button variant="outlined" startIcon={<ImportIcon />} onClick={() => setImportDialog(true)}>Import</Button>

//           {/* Enhanced Export Button with Format Selection */}
//           <Button
//             variant="outlined"
//             startIcon={exporting ? <CircularProgress size={20} /> : <ExportIcon />}
//             onClick={handleExportMenuOpen}
//             disabled={exporting}
//           >
//             {exporting ? 'Exporting...' : 'Export'}
//           </Button>

//           {/* Export Format Menu */}
//           <Menu
//             anchorEl={exportMenuAnchor}
//             open={Boolean(exportMenuAnchor)}
//             onClose={handleExportMenuClose}
//           >
//             <MenuItem onClick={() => handleExportWithFormat('csv')}>
//               <ListItemIcon>
//                 <DescriptionIcon fontSize="small" />
//               </ListItemIcon>
//               <ListItemText>Export as CSV</ListItemText>
//             </MenuItem>
//             <MenuItem onClick={() => handleExportWithFormat('xlsx')}>
//               <ListItemIcon>
//                 <FolderZipIcon fontSize="small" />
//               </ListItemIcon>
//               <ListItemText>Export as Excel (XLSX)</ListItemText>
//             </MenuItem>
//           </Menu>
//           <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setSelectedEmployee(null); setAddEmployeeDialog(true); }}>Add Employee</Button>
//         </Box>
//       </Box>

//       <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//         <Tabs value={tabValue} onChange={handleTabChange}>
//           <Tab label="All Employees" /><Tab label="Active" /><Tab label="Onboarding" /><Tab label="Probation" /><Tab label="Inactive" />
//         </Tabs>
//       </Box>

//       <Box sx={{ mt: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//         <TextField placeholder="Search employees..." value={searchQuery} onChange={handleSearch} sx={{ flex: 1, minWidth: 300 }}
//           InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>, endAdornment: searchQuery && <IconButton size="small" onClick={() => setSearchQuery('')}><CloseIcon /></IconButton> }} />
//         <FormControl sx={{ minWidth: 150 }}>
//           <InputLabel>Department</InputLabel>
//           <Select value={selectedDepartment} label="Department" onChange={(e) => setSelectedDepartment(e.target.value)}>
//             <MenuItem value="all">All Departments</MenuItem>
//             {departments.map((dept: any) => <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>)}
//           </Select>
//         </FormControl>
//         <FormControl sx={{ minWidth: 130 }}>
//           <InputLabel>Status</InputLabel>
//           <Select value={selectedStatus} label="Status" onChange={(e) => setSelectedStatus(e.target.value)}>
//             {statuses.map((status) => <MenuItem key={status.value} value={status.value}>{status.label}</MenuItem>)}
//           </Select>
//         </FormControl>
//         <Button variant="outlined" startIcon={<FilterIcon />} onClick={() => setFilterDrawerOpen(true)}>Advanced Filters</Button>
//         {(searchQuery || selectedDepartment !== 'all' || selectedStatus !== 'all') && <Button variant="text" onClick={resetFilters}>Clear Filters</Button>}
//       </Box>

//       {selectedEmployees.length > 0 && (
//         <Paper sx={{ mb: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//             <Typography><strong>{selectedEmployees.length}</strong> employees selected</Typography>
//             <Box sx={{ display: 'flex', gap: 1 }}>
//               <Button size="small" startIcon={<ExportIcon />}>Export Selected</Button>
//               <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={handleBulkDelete}>Delete Selected</Button>
//             </Box>
//           </Box>
//         </Paper>
//       )}

//       <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between' }}>
//         <Typography variant="body2" color="text.secondary">Showing {getTabFilteredEmployees().length} employees</Typography>
//       </Box>

//       {/* {fetchLoading && <Box sx={{ width: '100%', mb: 2 }}><LinearProgress /><Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>Loading employees...</Typography></Box>} */}
//       {fetchError && <Alert severity="error" sx={{ mb: 2 }} action={<Button color="inherit" size="small" onClick={fetchEmployees}>Retry</Button>}>{fetchError}</Alert>}

//       {!fetchLoading && viewMode === 'table' && (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
//               <TableRow>
//                 <TableCell padding="checkbox"><Checkbox checked={selectedEmployees.length === getTabFilteredEmployees().length && getTabFilteredEmployees().length > 0} indeterminate={selectedEmployees.length > 0 && selectedEmployees.length < getTabFilteredEmployees().length} onChange={handleSelectAll} /></TableCell>
//                 <TableCell>Employee</TableCell><TableCell>Department</TableCell><TableCell>Position</TableCell><TableCell>Location</TableCell><TableCell>Status</TableCell><TableCell>Join Date</TableCell><TableCell align="right">Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {getTabFilteredEmployees().slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((employee) => {
//                 const status = getStatusChip(employee.status);
//                 return (
//                   <TableRow key={employee._id} hover>
//                     <TableCell padding="checkbox"><Checkbox checked={selectedEmployees.includes(employee._id)} onChange={() => handleSelectEmployee(employee._id)} /></TableCell>
//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar sx={{ bgcolor: theme.palette.primary.main }}>{employee?.firstName?.charAt(0)}</Avatar>
//                         <Box><Typography variant="body2" fontWeight="500">{employee.firstName} {employee.lastName}</Typography><Typography variant="caption" color="text.secondary">{employee.email}</Typography></Box>
//                       </Box>
//                     </TableCell>
//                     <TableCell>{employee.department}</TableCell><TableCell>{employee.position}</TableCell><TableCell>{employee.currentAddress?.city}</TableCell>
//                     <TableCell><Chip label={status.label} color={status.color} size="small" variant="outlined" /></TableCell>
//                     <TableCell>{employee.joiningDate?.split('T')[0]}</TableCell>
//                     <TableCell align="right"><IconButton size="small" onClick={(e) => handleEmployeeMenuOpen(e, employee)}><MoreIcon /></IconButton></TableCell>
//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//           <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={getTabFilteredEmployees().length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} />
//         </TableContainer>
//       )}

//       <Menu anchorEl={employeeMenuAnchor} open={Boolean(employeeMenuAnchor)} onClose={handleEmployeeMenuClose}>
//         <MenuItem onClick={handleViewEmployee}><ListItemIcon><ViewIcon fontSize="small" /></ListItemIcon><ListItemText>View Details</ListItemText></MenuItem>
//         <MenuItem onClick={handleEditEmployee}><ListItemIcon><EditIcon fontSize="small" /></ListItemIcon><ListItemText>Edit</ListItemText></MenuItem>
//         <MenuItem onClick={handleDeleteEmployee}><ListItemIcon><DeleteIcon fontSize="small" color="error" /></ListItemIcon><ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText></MenuItem>
//       </Menu>

//       <Drawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
//         <Box sx={{ width: 400, p: 3 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}><Typography variant="h6">Advanced Filters</Typography><IconButton onClick={() => setFilterDrawerOpen(false)}><CloseIcon /></IconButton></Box>
//           <Stack spacing={3}>
//             <Typography variant="subtitle2">Salary Range</Typography>
//             <Grid container spacing={2}>
//               <Grid size={6}><TextField label="Min Salary" value={advancedFilters.minSalary} onChange={(e) => setAdvancedFilters({ ...advancedFilters, minSalary: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} size="small" fullWidth /></Grid>
//               <Grid size={6}><TextField label="Max Salary" value={advancedFilters.maxSalary} onChange={(e) => setAdvancedFilters({ ...advancedFilters, maxSalary: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} size="small" fullWidth /></Grid>
//             </Grid>
//             <Divider />
//             <Typography variant="subtitle2">Join Date Range</Typography>
//             <Grid container spacing={2}>
//               <Grid size={6}><TextField label="From" type="date" value={advancedFilters.joinDateFrom} onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateFrom: e.target.value })} InputLabelProps={{ shrink: true }} size="small" fullWidth /></Grid>
//               <Grid size={6}><TextField label="To" type="date" value={advancedFilters.joinDateTo} onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateTo: e.target.value })} InputLabelProps={{ shrink: true }} size="small" fullWidth /></Grid>
//             </Grid>
//             <Divider />
//             <Typography variant="subtitle2">Skills</Typography>
//             <Autocomplete multiple options={['React', 'Node.js', 'Python', 'TypeScript']} value={advancedFilters.skills} onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, skills: newValue })} renderInput={(params) => <TextField {...params} placeholder="Select skills" size="small" />} />
//             <Divider />
//             <Typography variant="subtitle2">Managers</Typography>
//             <Autocomplete multiple options={['Sarah Johnson', 'Michael Chen', 'Emily Brown']} value={advancedFilters.managers} onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, managers: newValue })} renderInput={(params) => <TextField {...params} placeholder="Select managers" size="small" />} />
//             <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
//               <Button fullWidth variant="outlined" onClick={() => setAdvancedFilters({ minSalary: '', maxSalary: '', joinDateFrom: '', joinDateTo: '', skills: [], managers: [] })}>Reset</Button>
//               <Button fullWidth variant="contained" onClick={() => setFilterDrawerOpen(false)}>Apply</Button>
//             </Box>
//           </Stack>
//         </Box>
//       </Drawer>

//       <Dialog
//         open={addEmployeeDialog}
//         onClose={() => {
//           setAddEmployeeDialog(false);
//           setActiveStep(0);
//           setCreatedEmployeeId(null);
//           setSelectedEmployee(null);
//         }}
//       >
//         <Box sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`, p: 3, color: 'white' }}>
//           <DialogTitle sx={{ p: 0, mb: 1, color: 'white' }}>{selectedEmployee ? 'Update Employee Details' : 'Add New Employee'}</DialogTitle>
//           <Typography variant="body2" sx={{ opacity: 0.9 }}>{selectedEmployee ? 'Edit employee information and update their profile' : 'Fill in the details below to add a new team member'}</Typography>
//         </Box>

//         <Box sx={{ px: 3, pt: 2 }}>
//           <Stepper activeStep={activeStep}>
//             <Step><StepLabel>Personal Info</StepLabel></Step>
//             <Step><StepLabel>Professional</StepLabel></Step>
//             <Step><StepLabel>Address & Contact</StepLabel></Step>
//             <Step><StepLabel>Bank & Emergency</StepLabel></Step>
//             <Step><StepLabel>Account & Security</StepLabel></Step>
//           </Stepper>
//         </Box>

//         <DialogContent dividers sx={{ overflowY: 'auto' }}>
//           {activeStep === 0 && (
//             <Grid container spacing={3}>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><PersonIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Mandatory Information</Typography></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="First Name *" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Last Name *" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Email *" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Phone *" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Date of Birth" type="date" value={formData.dateOfBirth} onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} InputLabelProps={{ shrink: true }} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <FormControl fullWidth>
//                   <InputLabel>Gender</InputLabel>
//                   <Select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} label="Gender">
//                     <MenuItem value="male">Male</MenuItem>
//                     <MenuItem value="female">Female</MenuItem>
//                     <MenuItem value="other">Other</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               {/* Marital Status Field */}
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <FormControl fullWidth>
//                   <InputLabel>Marital Status</InputLabel>
//                   <Select
//                     value={formData.maritalStatus || ''}
//                     onChange={(e) => {
//                       const newMaritalStatus = e.target.value;
//                       setFormData({
//                         ...formData,
//                         maritalStatus: newMaritalStatus,
//                         // Reset anniversary date if not married
//                         anniversaryDate: newMaritalStatus === 'married' ? formData.anniversaryDate : ''
//                       });
//                     }}
//                     label="Marital Status"
//                   >
//                     <MenuItem value="single">Single</MenuItem>
//                     <MenuItem value="married">Married</MenuItem>
//                     <MenuItem value="divorced">Divorced</MenuItem>
//                     <MenuItem value="widowed">Widowed</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               {/* Anniversary Date - Only show if married */}
//               {formData.maritalStatus === 'married' && (
//                 <Grid size={{ xs: 12, md: 6 }}>
//                   <TextField
//                     label="Anniversary Date"
//                     type="date"
//                     value={formData.anniversaryDate || ''}
//                     onChange={(e) => setFormData({ ...formData, anniversaryDate: e.target.value })}
//                     InputLabelProps={{ shrink: true }}
//                     fullWidth
//                     helperText="Date of marriage/wedding anniversary"
//                   />
//                 </Grid>
//               )}
//             </Grid>
//           )}

//           {activeStep === 1 && (
//             <Grid container spacing={3}>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><WorkIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Professional Information</Typography></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Alternative Phone" value={formData.alternativePhone} onChange={(e) => setFormData({ ...formData, alternativePhone: e.target.value })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Employee ID" value={formData.employeeId} onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })} fullWidth disabled={!!selectedEmployee} helperText={selectedEmployee ? "Cannot be changed" : "Auto-generated if empty"} /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Designation *" value={formData.designation} onChange={(e) => setFormData({ ...formData, designation: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Position *" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><FormControl fullWidth required><InputLabel>Department *</InputLabel><Select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} label="Department *">{departments.map((dept: any) => <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>)}</Select></FormControl></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><FormControl fullWidth><InputLabel>Employment Type</InputLabel><Select value={formData.employeeType} onChange={(e) => setFormData({ ...formData, employeeType: e.target.value })}><MenuItem value="permanent">Permanent</MenuItem><MenuItem value="contract">Contract</MenuItem><MenuItem value="intern">Intern</MenuItem><MenuItem value="temporary">Temporary</MenuItem></Select></FormControl></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Joining Date *" type="date" value={formData.joiningDate} onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })} InputLabelProps={{ shrink: true }} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Experience (years)" type="number" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Reporting Manager" value={formData.reportingManager} onChange={(e) => setFormData({ ...formData, reportingManager: e.target.value })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Work Location *" value={formData.workLocation} onChange={(e) => setFormData({ ...formData, workLocation: e.target.value })} fullWidth required /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><FormControl fullWidth><InputLabel>Work Mode</InputLabel><Select value={formData.workMode} onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}><MenuItem value="onsite">Onsite</MenuItem><MenuItem value="remote">Remote</MenuItem><MenuItem value="hybrid">Hybrid</MenuItem></Select></FormControl></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="CTC (Annual Salary)" value={formData.ctc} onChange={(e) => setFormData({ ...formData, ctc: e.target.value })} fullWidth InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} /></Grid>
//               <Grid size={12}><TextField label="Skills" placeholder="React, Node.js, TypeScript" value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} fullWidth helperText="Separate skills with commas" multiline rows={2} /></Grid>
//               <Grid size={12}><TextField label="Certifications" placeholder="AWS Certified, Google Cloud" value={formData.certifications} onChange={(e) => setFormData({ ...formData, certifications: e.target.value })} fullWidth helperText="Separate certifications with commas" multiline rows={2} /></Grid>
//             </Grid>
//           )}

//           {activeStep === 2 && (
//             <Grid container spacing={3}>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><LocationIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Address Details</Typography></Grid>
//               <Grid size={12}><TextField label="Street Address" value={formData.currentAddress.street} onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, street: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="City" value={formData.currentAddress.city} onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, city: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="State" value={formData.currentAddress.state} onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, state: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="Postal Code" value={formData.currentAddress.postalCode} onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, postalCode: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Country" value={formData.currentAddress.country} onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, country: e.target.value } })} fullWidth /></Grid>
//             </Grid>
//           )}

//           {activeStep === 3 && (
//             <Grid container spacing={3}>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><PiggyBank style={{ mr: 1, verticalAlign: 'middle' }} /> Bank Account Details (Optional)</Typography></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Account Holder Name" value={formData.bankAccount.accountName} onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, accountName: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Account Number" value={formData.bankAccount.accountNumber} onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, accountNumber: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="Bank Name" value={formData.bankAccount.bankName} onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, bankName: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><TextField label="IFSC Code" value={formData.bankAccount.ifscCode} onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, ifscCode: e.target.value } })} fullWidth /></Grid>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}><ShieldAlert fontSize="small" style={{ mr: 1, verticalAlign: 'middle' }} /> Emergency Contact (Optional)</Typography></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="Contact Name" value={formData.emergencyContact.name} onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, name: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="Relationship" value={formData.emergencyContact.relationship} onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, relationship: e.target.value } })} fullWidth /></Grid>
//               <Grid size={{ xs: 12, md: 4 }}><TextField label="Phone Number" value={formData.emergencyContact.phone} onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, phone: e.target.value } })} fullWidth /></Grid>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}><DescriptionIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Documents (Optional)</Typography></Grid>
//               <Grid size={12}><Button variant="outlined" component="label" startIcon={<FileUploadIcon />}>Upload Document<input type="file" hidden accept=".pdf,.doc,.docx" /></Button><Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>Supported: PDF, DOC, DOCX. Max 5MB</Typography></Grid>
//             </Grid>
//           )}

//           {activeStep === 4 && (
//             <Grid container spacing={3}>
//               <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><LockIcon style={{ mr: 1, verticalAlign: 'middle' }} /> Account Status</Typography></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}><MenuItem value="active">Active</MenuItem><MenuItem value="inactive">Inactive</MenuItem><MenuItem value="onboarding">Onboarding</MenuItem><MenuItem value="probation">Probation</MenuItem><MenuItem value="suspended">Suspended</MenuItem></Select></FormControl></Grid>
//               <Grid size={{ xs: 12, md: 6 }}><FormControlLabel control={<Checkbox checked={formData.isVerified} onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })} />} label="Email Verified" /></Grid>
//               {!selectedEmployee && (
//                 <>
//                   <Grid size={12}><Typography variant="subtitle1" fontWeight={600}><LockIcon style={{ mr: 1, verticalAlign: 'middle' }} /> Set Password</Typography></Grid>
//                   <Grid size={{ xs: 12, md: 6 }}><TextField label="Password" type="password" fullWidth required helperText="Minimum 8 characters with 1 uppercase and 1 number" /></Grid>
//                   <Grid size={{ xs: 12, md: 6 }}><TextField label="Confirm Password" type="password" fullWidth required /></Grid>
//                 </>
//               )}
//               {selectedEmployee && <Grid size={12}><Alert severity="info">Fields marked with * are required. Company Code and Employee ID cannot be modified.</Alert></Grid>}
//             </Grid>
//           )}
//         </DialogContent>

//         <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
//           <Button onClick={() => setAddEmployeeDialog(false)} variant="outlined">Cancel</Button>
//           <Box sx={{ flex: 1 }} />
//           <Button onClick={() => setActiveStep((prev) => prev - 1)} disabled={activeStep === 0} variant="outlined">Back</Button>
//           {activeStep === 4 ? (
//             <Button variant="contained" onClick={handleFormSubmit} disabled={updateLoading} sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` }}>
//               {updateLoading ? (selectedEmployee ? 'Updating...' : 'Adding...') : (selectedEmployee ? 'Update Employee' : 'Add Employee')}
//             </Button>
//           ) : (
//             // <Button variant="contained" onClick={() => setActiveStep((prev) => prev + 1)}>Next</Button>
//             <Button
//               variant="contained"
//               onClick={handleNext}
//               disabled={updateLoading}
//             >
//               {updateLoading ? (
//                 activeStep === 0 && !selectedEmployee ? 'Creating...' : 'Saving...'
//               ) : 'Next'}
//             </Button>
//           )}
//         </DialogActions>
//       </Dialog>

//       {/* IMPORT */}
//       <Dialog open={importDialog} onClose={() => setImportDialog(false)} maxWidth="sm" fullWidth>
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <FileUploadIcon color="primary" />
//             <Typography variant="h6">Import Employees</Typography>
//           </Box>
//         </DialogTitle>

//         <DialogContent dividers>
//           <Stack spacing={3}>
//             {!importFile ? (
//               <>
//                 {/* File Upload Area */}
//                 <Box
//                   sx={{
//                     border: `2px dashed ${theme.palette.divider}`,
//                     borderRadius: 3,
//                     p: 4,
//                     textAlign: 'center',
//                     bgcolor: alpha(theme.palette.primary.main, 0.02),
//                     transition: 'all 0.2s',
//                     '&:hover': {
//                       borderColor: theme.palette.primary.main,
//                       bgcolor: alpha(theme.palette.primary.main, 0.04),
//                     }
//                   }}
//                 >
//                   <input type="file" accept=".csv,.xlsx,.xls" id="import-file" style={{ display: 'none' }} onChange={handleFileUpload} />
//                   <label htmlFor="import-file" style={{ cursor: 'pointer' }}>
//                     <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
//                       <FileUploadIcon sx={{ fontSize: 32 }} />
//                     </Avatar>
//                     <Typography variant="h6">Click to upload or drag and drop</Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
//                       CSV, Excel files (XLSX, XLS) up to 10MB
//                     </Typography>
//                   </label>
//                   <Button
//                     variant="outlined"
//                     startIcon={<DownloadIcon />}
//                     onClick={downloadTemplate}
//                     sx={{ mt: 2 }}
//                   >
//                     Download Sample Template
//                   </Button>
//                 </Box>

//                 {/* File Format Chips */}
//                 <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
//                   <Chip icon={<DescriptionIcon />} label="CSV" variant="outlined" />
//                   <Chip icon={<FolderZipIcon />} label="XLSX" variant="outlined" />
//                   <Chip icon={<FolderZipIcon />} label="XLS" variant="outlined" />
//                 </Box>

//                 {/* Info Alert */}
//                 <Alert severity="info" sx={{ borderRadius: 2 }}>
//                   <Typography variant="body2" fontWeight={500}>Template includes:</Typography>
//                   <Typography variant="caption" color="text.secondary">
//                     First Name, Last Name, Email, Phone, Department, Designation, Position, Employee ID, Joining Date, CTC, Work Location
//                   </Typography>
//                 </Alert>
//               </>
//             ) : importing ? (
//               // Import Progress
//               <Box sx={{ textAlign: 'center', py: 4 }}>
//                 <CircularProgress size={60} sx={{ mb: 2 }} />
//                 <Typography variant="h6">Importing Employees...</Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
//                   Please wait while we process your file
//                 </Typography>
//                 <LinearProgress variant="determinate" value={importProgress} sx={{ mt: 3, height: 8, borderRadius: 4 }} />
//                 <Typography variant="body2" sx={{ mt: 1 }}>{importProgress}% complete</Typography>
//               </Box>
//             ) : importSuccess ? (
//               // Import Success
//               <Box sx={{ textAlign: 'center', py: 4 }}>
//                 <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
//                 <Typography variant="h6" gutterBottom>Import Successful!</Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {importSummary?.success || importPreview.length} employees imported successfully
//                   {importSummary?.failed > 0 && `, ${importSummary.failed} failed`}
//                 </Typography>
//                 {importSummary?.failed > 0 && (
//                   <Button
//                     size="small"
//                     variant="text"
//                     sx={{ mt: 1 }}
//                     onClick={downloadErrorReport}
//                   >
//                     Download Error Report
//                   </Button>
//                 )}
//               </Box>
//             ) : (
//               // File Preview & Options
//               <>
//                 {/* File Info */}
//                 <Alert severity="info" sx={{ borderRadius: 2 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                     <Box>
//                       <Typography variant="body2" fontWeight={500}>File: {importFile?.name}</Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         Size: {((importFile?.size || 0) / 1024).toFixed(2)} KB •
//                         Records found: {importPreview.length}
//                       </Typography>
//                     </Box>
//                     <IconButton size="small" onClick={() => setImportFile(null)}>
//                       <DeleteIcon fontSize="small" />
//                     </IconButton>
//                   </Box>
//                 </Alert>

//                 {/* File Preview */}
//                 {/* File Preview */}
//                 {importPreview.length > 0 && (
//                   <Paper variant="outlined" sx={{ p: 2, maxHeight: 300, overflow: 'auto' }}>
//                     <Typography variant="caption" color="text.secondary" gutterBottom display="block">
//                       Preview (first 5 rows):
//                     </Typography>
//                     <Table size="small" sx={{ '& td, & th': { fontSize: '0.75rem', py: 0.5 } }}>
//                       <TableHead>
//                         <TableRow>
//                           {Object.keys(importPreview[0] || {})
//                             .filter(key => key !== '_validation')
//                             .map(key => (
//                               <TableCell key={key} sx={{ fontWeight: 600 }}>{key}</TableCell>
//                             ))}
//                           <TableCell sx={{ fontWeight: 600 }}>Valid</TableCell>
//                         </TableRow>
//                       </TableHead>
//                       <TableBody>
//                         {importPreview.map((row, idx) => (
//                           <TableRow key={idx}>
//                             {Object.entries(row)
//                               .filter(([key]) => key !== '_validation')
//                               .map(([key, value]) => {
//                                 // Safely convert value to string for display
//                                 let displayValue = '—';

//                                 if (value !== null && value !== undefined) {
//                                   // Handle different value types
//                                   if (typeof value === 'string') {
//                                     displayValue = value.length > 30 ? `${value.substring(0, 30)}...` : value;
//                                   } else if (typeof value === 'number') {
//                                     displayValue = value.toString();
//                                   } else if (typeof value === 'boolean') {
//                                     displayValue = value ? 'Yes' : 'No';
//                                   } else if (value instanceof Date) {
//                                     displayValue = value.toLocaleDateString();
//                                   } else if (typeof value === 'object') {
//                                     displayValue = JSON.stringify(value).substring(0, 30);
//                                   } else {
//                                     displayValue = String(value).substring(0, 30);
//                                   }
//                                 }

//                                 return (
//                                   <TableCell key={key}>
//                                     {displayValue}
//                                   </TableCell>
//                                 );
//                               })}
//                             <TableCell>
//                               {row._validation?.isValid ? (
//                                 <CheckCircleIcon color="success" sx={{ fontSize: 16 }} />
//                               ) : (
//                                 <Error color="error" sx={{ fontSize: 16 }} />
//                               )}
//                             </TableCell>
//                           </TableRow>
//                         ))}
//                       </TableBody>
//                     </Table>
//                   </Paper>
//                 )}

//                 {/* Department & Designation Assignment */}
//                 <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                   <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <BusinessIcon fontSize="small" color="primary" />
//                     Default Department & Designation
//                   </Typography>
//                   <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
//                     Assign employees without department/designation to these defaults
//                   </Typography>

//                   <Grid container spacing={2}>
//                     <Grid size={{ xs: 12, md: 6 }}>
//                       <FormControl fullWidth size="small">
//                         <InputLabel>Default Department</InputLabel>
//                         <Select
//                           value={defaultDepartment}
//                           label="Default Department"
//                           onChange={(e) => setDefaultDepartment(e.target.value)}
//                         >
//                           <MenuItem value="">None (leave as is)</MenuItem>
//                           {departments.map((dept) => (
//                             <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>
//                           ))}
//                         </Select>
//                       </FormControl>
//                     </Grid>
//                     <Grid size={{ xs: 12, md: 6 }}>
//                       <FormControl fullWidth size="small">
//                         <InputLabel>Default Designation</InputLabel>
//                         <Select
//                           value={defaultDesignation}
//                           label="Default Designation"
//                           onChange={(e) => setDefaultDesignation(e.target.value)}
//                         >
//                           <MenuItem value="">None (leave as is)</MenuItem>
//                           {designations.map((desig) => (
//                             <MenuItem key={desig._id} value={desig.name}>{desig.name}</MenuItem>
//                           ))}
//                         </Select>
//                       </FormControl>
//                     </Grid>
//                   </Grid>
//                 </Paper>

//                 {/* Warning for replace option */}
//                 {importOption === 'replace' && (
//                   <Alert severity="warning" sx={{ borderRadius: 2 }}>
//                     <Typography variant="body2" fontWeight={500}>⚠️ Warning: Replace All Employees</Typography>
//                     <Typography variant="caption" color="text.secondary">
//                       This will remove all existing employees and replace them with the imported data.
//                       This action cannot be undone.
//                     </Typography>
//                   </Alert>
//                 )}
//               </>
//             )}
//           </Stack>
//         </DialogContent>

//         <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
//           <Button onClick={() => setImportDialog(false)} variant="outlined">
//             Cancel
//           </Button>
//           {importFile && !importing && !importSuccess && (
//             <Button
//               variant="contained"
//               onClick={handleImport}
//               startIcon={<ImportUpIcon />}
//               sx={{
//                 background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
//                 '&:hover': {
//                   background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
//                 }
//               }}
//             >
//               Start Import
//             </Button>
//           )}
//           {importSuccess && (
//             <Button variant="contained" onClick={() => {
//               setImportDialog(false);
//               setImportFile(null);
//               setImportSuccess(false);
//               setImportPreview([]);
//               setImportProgress(0);
//               fetchEmployees();
//             }}>
//               Done
//             </Button>
//           )}
//         </DialogActions>
//       </Dialog>

//       <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
//         <Alert severity={snackbar.severity as any} variant="filled">{snackbar.message}</Alert>
//       </Snackbar>

//       <EmployeeDetailModal open={viewModalOpen} onClose={() => { setViewModalOpen(false); setViewEmployee(null); }} employee={viewEmployee} />



//       {/* Temp Password Dialog */}
//       <Dialog
//         open={tempPasswordDialog.open}
//         maxWidth="xs"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 3 } }}
//       >
//         <DialogTitle sx={{ p: 0 }}>
//           <Box sx={{
//             background: `linear-gradient(135deg, ${theme.palette.success.dark}, ${theme.palette.success.main})`,
//             p: 3, color: 'white', borderRadius: '12px 12px 0 0',
//             display: 'flex', alignItems: 'center', gap: 1.5,
//           }}>
//             <CheckCircleIcon sx={{ fontSize: 32 }} />
//             <Box>
//               <Typography variant="h6" fontWeight={700}>Employee Added!</Typography>
//               <Typography variant="body2" sx={{ opacity: 0.9 }}>Share these credentials with the employee</Typography>
//             </Box>
//           </Box>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
//             <Typography variant="body2" fontWeight={600}>Save this password now</Typography>
//             <Typography variant="caption">It will not be shown again after you close this dialog.</Typography>
//           </Alert>

//           {/* Employee Info */}
//           <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//               <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
//                 {tempPasswordDialog.employeeName?.charAt(0)}
//               </Avatar>
//               <Box>
//                 <Typography variant="body2" fontWeight={600}>{tempPasswordDialog.employeeName}</Typography>
//                 <Typography variant="caption" color="text.secondary">{tempPasswordDialog.email}</Typography>
//               </Box>
//             </Box>
//           </Paper>

//           {/* Credentials */}
//           <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.03) }}>
//             {/* Email */}
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
//               <Box>
//                 <Typography variant="caption" color="text.secondary">Login Email</Typography>
//                 <Typography variant="body2" fontWeight={600}>{tempPasswordDialog.email}</Typography>
//               </Box>
//               <IconButton
//                 size="small"
//                 onClick={() => {
//                   navigator.clipboard.writeText(tempPasswordDialog.email);
//                   setSnackbar({ open: true, message: 'Email copied!', severity: 'success' });
//                 }}
//               >
//                 <ContentCopyIcon fontSize="small" />
//               </IconButton>
//             </Box>

//             <Divider sx={{ my: 1.5 }} />

//             {/* Password */}
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//               <Box>
//                 <Typography variant="caption" color="text.secondary">Temporary Password</Typography>
//                 <Typography
//                   variant="h6"
//                   fontWeight={700}
//                   sx={{ letterSpacing: 3, fontFamily: 'monospace', color: theme.palette.primary.main }}
//                 >
//                   {tempPasswordDialog.password}
//                 </Typography>
//               </Box>
//               <IconButton
//                 size="small"
//                 onClick={() => {
//                   navigator.clipboard.writeText(tempPasswordDialog.password);
//                   setSnackbar({ open: true, message: 'Password copied!', severity: 'success' });
//                 }}
//               >
//                 <ContentCopyIcon fontSize="small" />
//               </IconButton>
//             </Box>
//           </Paper>

//           <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'block' }}>
//             💡 Ask the employee to change this password after their first login.
//           </Typography>
//         </DialogContent>

//         <DialogActions sx={{ p: 2.5, pt: 0, gap: 1 }}>
//           <Button
//             variant="outlined"
//             fullWidth
//             startIcon={<ContentCopyIcon />}
//             onClick={() => {
//               navigator.clipboard.writeText(
//                 `Login: ${tempPasswordDialog.email}\nPassword: ${tempPasswordDialog.password}`
//               );
//               setSnackbar({ open: true, message: 'Credentials copied!', severity: 'success' });
//             }}
//           >
//             Copy Both
//           </Button>
//           <Button
//             variant="contained"
//             fullWidth
//             onClick={() => setTempPasswordDialog({ open: false, password: '', employeeName: '', email: '' })}
//           >
//             Done
//           </Button>
//         </DialogActions>
//       </Dialog>


//     </Box>
//   );
// }



'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Drawer,
  Divider,
  Stack,
  Menu,
  ListItemIcon,
  ListItemText,
  Alert,
  Snackbar,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  alpha,
  Tab,
  Tabs,
  FormControlLabel,
  Checkbox,
  Autocomplete,
  Stepper,
  Step,
  StepLabel,
  CircularProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  CloudUpload as ImportIcon,
  CloudDownload as ExportIcon,
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Work as WorkIcon,
  LocationOn as LocationIcon,
  FileUpload as FileUploadIcon,
  Download as DownloadIcon,
  Close as CloseIcon,
  ArrowUpward as ImportUpIcon,
  CheckCircle as CheckCircleIcon,
  Description as DescriptionIcon,
  FolderZip as FolderZipIcon,
  Person as PersonIcon,
  Cake as CakeIcon,
  Business as BusinessIcon,
  Star as StarIcon,
  Verified as VerifiedIcon,
  AccessTime as AccessTimeIcon,
  Update as UpdateIcon,
  Code as CodeIcon,
  ContentCopy as ContentCopyIcon,
  Error,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import * as XLSX from 'xlsx';
import { LockIcon, PiggyBank, ShieldAlert } from 'lucide-react';
import { useEmployees } from '@/app/hooks/useEmployees';
import { useDepartments } from '@/app/hooks/useDepartments';
import { useDesignations } from '@/app/hooks/useDesignations';

// Status options
const statuses = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'inactive', label: 'Inactive', color: 'error' },
  { value: 'onboarding', label: 'Onboarding', color: 'info' },
  { value: 'probation', label: 'Probation', color: 'warning' },
  { value: 'suspended', label: 'Suspended', color: 'warning' },
  { value: 'pending', label: 'Pending', color: 'warning' },
];

// Employee Detail Modal Component
interface EmployeeDetailModalProps {
  open: boolean;
  onClose: () => void;
  employee: any;
}

function EmployeeDetailModal({ open, onClose, employee }: EmployeeDetailModalProps) {
  const theme = useTheme();
  if (!employee) return null;

  const formatDate = (date: string) => {
    if (!date) return '—';
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const statusColor: any = {
    active: 'success',
    inactive: 'error',
    pending: 'warning',
    suspended: 'error',
    onboarding: 'info',
    probation: 'warning',
  };

  const employeeTypeColor: any = {
    permanent: 'success',
    contract: 'info',
    intern: 'warning',
    temporary: 'default',
  };

  const InfoRow = ({ label, value, icon }: { label: string; value: any; icon?: React.ReactNode }) => (
    <Box sx={{
      display: 'flex',
      py: 1.5,
      borderBottom: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
      '&:last-child': { borderBottom: 'none' }
    }}>
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        minWidth: 140,
        gap: 1,
        color: theme.palette.text.secondary
      }}>
        {icon && <Box sx={{ fontSize: 18, display: 'flex', alignItems: 'center' }}>{icon}</Box>}
        <Typography variant="body2" fontWeight={500}>
          {label}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500, ml: 2 }}>
        {value || '—'}
      </Typography>
    </Box>
  );

  const Section = ({ title, icon, children, bgColor }: {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    bgColor?: string;
  }) => (
    <Card variant="outlined" sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ p: 1.5, bgcolor: bgColor || alpha(theme.palette.primary.main, 0.05), borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ color: theme.palette.primary.main }}>{icon}</Box>
          <Typography variant="subtitle2" fontWeight={700} color="primary">{title}</Typography>
        </Box>
      </Box>
      <Box sx={{ p: 2 }}>{children}</Box>
    </Card>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 4, bgcolor: theme.palette.background.paper, overflow: 'hidden' } }}
    >
      <DialogTitle sx={{ p: 0 }}>
        <Box sx={{ position: 'relative', background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`, p: 3, color: 'white' }}>
          <IconButton onClick={onClose} size="small" sx={{ position: 'absolute', right: 16, top: 16, color: 'white', bgcolor: alpha('#fff', 0.2) }}>
            <CloseIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Avatar sx={{ width: 100, height: 100, bgcolor: alpha('#fff', 0.2), fontSize: 40, fontWeight: 700, border: '4px solid white' }}>
              {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h4" fontWeight={700}>{employee.firstName} {employee.lastName}</Typography>
              <Typography variant="body1" sx={{ mb: 1, opacity: 0.9 }}>{employee.designation} · {employee.department}</Typography>
              <Stack direction="row" spacing={1}>
                <Chip label={employee.status?.toUpperCase()} color={statusColor[employee.status] || 'default'} size="small" />
                <Chip label={employee.employeeId} size="small" variant="outlined" sx={{ bgcolor: alpha('#fff', 0.2), borderColor: alpha('#fff', 0.3), color: 'white' }} />
                <Chip label={employee.employeeType?.toUpperCase()} size="small" color={employeeTypeColor[employee.employeeType]} />
              </Stack>
            </Box>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3, bgcolor: alpha(theme.palette.background.default, 0.4), maxHeight: '70vh', overflowY: 'auto' }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Section title="Personal Information" icon={<PersonIcon fontSize="small" />}>
              <InfoRow label="Email" value={employee.email} icon={<EmailIcon fontSize="small" />} />
              <InfoRow label="Phone" value={employee.phone} icon={<PhoneIcon fontSize="small" />} />
              <InfoRow label="Alternative Phone" value={employee.alternativePhone} />
              <InfoRow label="Date of Birth" value={employee.dateOfBirth ? formatDate(employee.dateOfBirth) : null} icon={<CakeIcon fontSize="small" />} />
              <InfoRow label="Gender" value={employee.gender} />
            </Section>

            <Section title="Address" icon={<LocationIcon fontSize="small" />}>
              <InfoRow label="Street" value={employee.currentAddress?.street} />
              <InfoRow label="City" value={employee.currentAddress?.city} />
              <InfoRow label="State" value={employee.currentAddress?.state} />
              <InfoRow label="Postal Code" value={employee.currentAddress?.postalCode} />
              <InfoRow label="Country" value={employee.currentAddress?.country} />
            </Section>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Section title="Professional Information" icon={<WorkIcon fontSize="small" />}>
              <InfoRow label="Company Code" value={employee.companyCode} />
              <InfoRow label="Department" value={employee.department} />
              <InfoRow label="Designation" value={employee.designation} />
              <InfoRow label="Position" value={employee.position} />
              <InfoRow label="Employment Type" value={employee.employeeType} />
              <InfoRow label="Joining Date" value={employee.joiningDate ? formatDate(employee.joiningDate) : null} />
              <InfoRow label="Experience" value={employee.experience ? `${employee.experience} years` : null} />
              <InfoRow label="Reporting Manager" value={employee.reportingManager} />
              <InfoRow label="Work Location" value={employee.workLocation} />
              <InfoRow label="Work Mode" value={employee.workMode} />
            </Section>

            <Section title="Rewards & Points" icon={<StarIcon fontSize="small" />}>
              <InfoRow label="Total Points" value={employee.totalPoints} />
              <InfoRow label="Available Points" value={employee.availablePoints} />
              <InfoRow label="Redeemed Points" value={employee.redeemedPoints} />
            </Section>

            <Section title="Account Status" icon={<LockIcon fontSize="small" />}>
              <InfoRow label="Status" value={employee.status} />
              <InfoRow label="Email Verified" value={employee.isVerified ? 'Yes' : 'No'} icon={<VerifiedIcon fontSize="small" />} />
            </Section>
          </Grid>

          {employee.skills?.length > 0 && (
            <Grid size={12}>
              <Section title="Skills & Expertise" icon={<CodeIcon fontSize="small" />}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {employee.skills.map((skill: string, index: number) => (
                    <Chip key={index} label={skill} size="medium" variant="outlined" color="primary" />
                  ))}
                </Box>
              </Section>
            </Grid>
          )}
        </Grid>

        <Card variant="outlined" sx={{ mt: 3, p: 2, borderRadius: 3 }}>
          <Stack direction="row" spacing={3} flexWrap="wrap">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BusinessIcon fontSize="small" color="action" />
              <Typography variant="caption">Company Code: <strong>{employee.companyCode}</strong></Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <VerifiedIcon fontSize="small" color={employee.isVerified ? 'success' : 'disabled'} />
              <Typography variant="caption">Verified: <strong>{employee.isVerified ? 'Yes' : 'No'}</strong></Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AccessTimeIcon fontSize="small" color="action" />
              <Typography variant="caption">Created: <strong>{employee.createdAt ? formatDate(employee.createdAt) : '—'}</strong></Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <UpdateIcon fontSize="small" color="action" />
              <Typography variant="caption">Updated: <strong>{employee.updatedAt ? formatDate(employee.updatedAt) : '—'}</strong></Typography>
            </Box>
          </Stack>
        </Card>
      </DialogContent>

      <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
        <Button onClick={onClose} variant="outlined">Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function EmployeesPage() {
  const theme = useTheme();
  const router = useRouter();

  // Use hooks instead of direct state
  const { 
    employees, 
    loading: employeesLoading, 
    error: employeesError,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    bulkDeleteEmployees,
    exportEmployees,
    exportSelectedEmployees,
    bulkImportEmployees
  } = useEmployees();
  
  const { 
    departments, 
    fetchDepartments 
  } = useDepartments();
  
  const { 
    designations, 
    fetchDesignations 
  } = useDesignations();

  // UI State only
  const [filteredEmployees, setFilteredEmployees] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [employeeMenuAnchor, setEmployeeMenuAnchor] = useState<null | HTMLElement>(null);
  const [addEmployeeDialog, setAddEmployeeDialog] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
  const [tabValue, setTabValue] = useState(0);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [advancedFilters, setAdvancedFilters] = useState({
    minSalary: '',
    maxSalary: '',
    joinDateFrom: '',
    joinDateTo: '',
    skills: [] as string[],
    managers: [] as string[],
  });
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewEmployee, setViewEmployee] = useState<any>(null);
  const [createdEmployeeId, setCreatedEmployeeId] = useState<string | null>(null);

  // Import Dialog States
  const [importDialog, setImportDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importSuccess, setImportSuccess] = useState(false);
  const [importPreview, setImportPreview] = useState<any[]>([]);
  const [importOption, setImportOption] = useState('add');
  const [importSummary, setImportSummary] = useState<any>(null);
  const [defaultDepartment, setDefaultDepartment] = useState('');
  const [defaultDesignation, setDefaultDesignation] = useState('');

  // Export
  const [exportFormat, setExportFormat] = useState<'csv' | 'xlsx'>('csv');
  const [exporting, setExporting] = useState(false);
  const [exportMenuAnchor, setExportMenuAnchor] = useState<null | HTMLElement>(null);

  const [tempPasswordDialog, setTempPasswordDialog] = useState({
    open: false,
    password: '',
    employeeName: '',
    email: '',
  });

  // Form Data State
  const [formData, setFormData] = useState<any>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    alternativePhone: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    anniversaryDate: '',
    employeeId: '',
    designation: '',
    position: '',
    department: '',
    employeeType: 'permanent',
    joiningDate: '',
    experience: '',
    reportingManager: '',
    workLocation: '',
    workMode: 'onsite',
    ctc: '',
    skills: '',
    certifications: '',
    currentAddress: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    },
    bankAccount: {
      accountName: '',
      accountNumber: '',
      bankName: '',
      ifscCode: '',
    },
    emergencyContact: {
      name: '',
      relationship: '',
      phone: '',
    },
    status: 'active',
    isVerified: false,
  });

  // Initialize form data when editing
  useEffect(() => {
    if (selectedEmployee && addEmployeeDialog) {
      setFormData({
        firstName: selectedEmployee.firstName || '',
        lastName: selectedEmployee.lastName || '',
        email: selectedEmployee.email || '',
        phone: selectedEmployee.phone || '',
        alternativePhone: selectedEmployee.alternativePhone || '',
        dateOfBirth: selectedEmployee.dateOfBirth?.split('T')[0] || '',
        gender: selectedEmployee.gender || '',
        maritalStatus: selectedEmployee.maritalStatus || '',
        anniversaryDate: selectedEmployee.anniversaryDate?.split('T')[0] || '',
        employeeId: selectedEmployee.employeeId || '',
        designation: selectedEmployee.designation || '',
        position: selectedEmployee.position || '',
        department: selectedEmployee.department || '',
        employeeType: selectedEmployee.employeeType || 'permanent',
        joiningDate: selectedEmployee.joiningDate?.split('T')[0] || '',
        experience: selectedEmployee.experience || '',
        reportingManager: selectedEmployee.reportingManager || '',
        workLocation: selectedEmployee.workLocation || '',
        workMode: selectedEmployee.workMode || 'onsite',
        ctc: selectedEmployee.ctc || '',
        skills: selectedEmployee.skills?.join(', ') || '',
        certifications: selectedEmployee.certifications?.map((c: any) => c.name).join(', ') || '',
        currentAddress: {
          street: selectedEmployee.currentAddress?.street || '',
          city: selectedEmployee.currentAddress?.city || '',
          state: selectedEmployee.currentAddress?.state || '',
          postalCode: selectedEmployee.currentAddress?.postalCode || '',
          country: selectedEmployee.currentAddress?.country || 'India',
        },
        bankAccount: {
          accountName: selectedEmployee.bankAccount?.accountName || '',
          accountNumber: selectedEmployee.bankAccount?.accountNumber || '',
          bankName: selectedEmployee.bankAccount?.bankName || '',
          ifscCode: selectedEmployee.bankAccount?.ifscCode || '',
        },
        emergencyContact: {
          name: selectedEmployee.emergencyContact?.name || '',
          relationship: selectedEmployee.emergencyContact?.relationship || '',
          phone: selectedEmployee.emergencyContact?.phone || '',
        },
        status: selectedEmployee.status || 'active',
        isVerified: selectedEmployee.isVerified || false,
      });
    } else if (addEmployeeDialog && !selectedEmployee) {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        alternativePhone: '',
        dateOfBirth: '',
        gender: '',
        maritalStatus: '',
        anniversaryDate: '',
        employeeId: '',
        designation: '',
        position: '',
        department: '',
        employeeType: 'permanent',
        joiningDate: '',
        experience: '',
        reportingManager: '',
        workLocation: '',
        workMode: 'onsite',
        ctc: '',
        skills: '',
        certifications: '',
        currentAddress: {
          street: '',
          city: '',
          state: '',
          postalCode: '',
          country: 'India',
        },
        bankAccount: {
          accountName: '',
          accountNumber: '',
          bankName: '',
          ifscCode: '',
        },
        emergencyContact: {
          name: '',
          relationship: '',
          phone: '',
        },
        status: 'active',
        isVerified: false,
      });
    }
  }, [selectedEmployee, addEmployeeDialog]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch data on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    
    fetchEmployees();
    fetchDepartments();
    fetchDesignations();
  }, []);

  // Fetch employees when filters change
  useEffect(() => {
    fetchEmployees({
      search: debouncedSearch,
      department: selectedDepartment !== 'all' ? selectedDepartment : undefined,
      status: selectedStatus !== 'all' ? selectedStatus : undefined,
    });
  }, [debouncedSearch, selectedDepartment, selectedStatus]);

  // Apply filters to UI
  useEffect(() => {
    if (employees.length > 0) {
      let filtered = [...employees];
      const tabStatus = getTabStatusFilter();
      
      if (selectedLocation !== 'All Locations') {
        filtered = filtered.filter(emp => emp.currentAddress?.city === selectedLocation);
      }
      
      if (tabStatus !== 'all') {
        filtered = filtered.filter(emp => emp.status === tabStatus);
      }
      
      setFilteredEmployees(filtered);
      setPage(0);
    }
  }, [employees, selectedLocation, tabValue]);

  const getTabStatusFilter = () => {
    switch (tabValue) {
      case 0: return 'all';
      case 1: return 'active';
      case 2: return 'onboarding';
      case 3: return 'probation';
      case 4: return 'inactive';
      default: return 'all';
    }
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleEmployeeMenuOpen = (event: React.MouseEvent<HTMLElement>, employee: any) => {
    setEmployeeMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleEmployeeMenuClose = () => {
    setEmployeeMenuAnchor(null);
  };

  const handleViewEmployee = () => {
    if (selectedEmployee) {
      setViewEmployee(selectedEmployee);
      setViewModalOpen(true);
    }
    handleEmployeeMenuClose();
  };

  const handleEditEmployee = () => {
    if (selectedEmployee) {
      setAddEmployeeDialog(true);
    }
    handleEmployeeMenuClose();
  };

  const handleNext = async () => {
    // Edit mode — just advance through steps
    if (selectedEmployee) {
      setActiveStep(prev => prev + 1);
      return;
    }

    // Add mode step 0 — create employee
    if (activeStep === 0) {
      setUpdateLoading(true);
      try {
        const result = await addEmployee({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: formData.dateOfBirth || undefined,
          gender: formData.gender || undefined,
          maritalStatus: formData.maritalStatus || undefined,
          anniversaryDate: formData.anniversaryDate || undefined,
        });

        setCreatedEmployeeId(result.data._id);
        if (result.tempPassword) {
          setTempPasswordDialog({
            open: true,
            password: result.tempPassword,
            employeeName: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
          });
        }
        setActiveStep(prev => prev + 1);

      } catch (error: any) {
        setSnackbar({ open: true, message: error.message || 'Failed to create employee', severity: 'error' });
      } finally {
        setUpdateLoading(false);
      }
      return;
    }

    // Add mode steps 1-4 — just advance
    setActiveStep(prev => prev + 1);
  };

  const handleDeleteEmployee = async () => {
    if (!selectedEmployee) return;
    handleEmployeeMenuClose();
    
    try {
      await deleteEmployee(selectedEmployee._id);
      setSnackbar({ 
        open: true, 
        message: `${selectedEmployee.firstName} ${selectedEmployee.lastName} deleted successfully`, 
        severity: 'success' 
      });
    } catch (error: any) {
      setSnackbar({ open: true, message: error.message || 'Failed to delete employee', severity: 'error' });
    }
  };

  const handleFormSubmit = async () => {
    const employeeId = selectedEmployee?._id || createdEmployeeId;

    if (!employeeId) {
      setSnackbar({ open: true, message: 'No employee found to update', severity: 'error' });
      return;
    }

    setUpdateLoading(true);
    try {
      const finalPayload = {
        alternativePhone: formData.alternativePhone || undefined,
        designation: formData.designation,
        position: formData.position,
        department: formData.department,
        employeeType: formData.employeeType,
        joiningDate: formData.joiningDate,
        experience: formData.experience ? parseInt(formData.experience) : undefined,
        reportingManager: formData.reportingManager || undefined,
        workLocation: formData.workLocation,
        workMode: formData.workMode,
        ctc: formData.ctc || undefined,
        skills: formData.skills
          ? formData.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
          : [],
        certifications: formData.certifications
          ? formData.certifications.split(',').map((c: string) => c.trim()).filter(Boolean)
          : [],
        currentAddress: formData.currentAddress,
        bankAccount: formData.bankAccount,
        emergencyContact: formData.emergencyContact,
        status: formData.status,
        isVerified: formData.isVerified,
      };

      await updateEmployee(employeeId, finalPayload);
      
      setSnackbar({
        open: true,
        message: selectedEmployee ? 'Employee updated successfully' : 'Employee added successfully',
        severity: 'success',
      });
      
      setAddEmployeeDialog(false);
      setSelectedEmployee(null);
      setCreatedEmployeeId(null);
      setActiveStep(0);

    } catch (error: any) {
      setSnackbar({ open: true, message: error.message || 'Failed to save employee', severity: 'error' });
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImportFile(file);
      setImportError(null);

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          const fileExtension = file.name.split('.').pop()?.toLowerCase();

          let json: any[] = [];

          if (fileExtension === 'csv') {
            const csvText = data as string;
            const lines = csvText.split('\n');
            const headers = lines[0].split(',').map(h => h.trim());

            json = lines.slice(1)
              .filter(line => line.trim())
              .map(line => {
                const values = line.split(',').map(v => v.trim());
                const row: any = {};
                headers.forEach((header, index) => {
                  row[header] = values[index];
                });
                return row;
              });
          } else {
            const workbook = XLSX.read(data, { type: 'binary' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            json = XLSX.utils.sheet_to_json(worksheet);
          }

          const validatedPreview = json.slice(0, 5).map(row => ({
            ...row,
            _validation: {
              isValid: row.firstName && row.lastName && row.email && row.phone,
              errors: []
            }
          }));

          setImportPreview(validatedPreview);

          if (json.length === 0) {
            setImportError('No valid data found in file');
          }

        } catch (error) {
          setImportError('Failed to parse file. Please check the format.');
          console.error('File parse error:', error);
        }
      };

      if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
      } else {
        reader.readAsBinaryString(file);
      }
    }
  };

  const handleImport = async () => {
    if (!importFile) return;

    setImporting(true);
    setImportProgress(0);

    try {
      const result = await bulkImportEmployees(importFile, {
        importOption,
        defaultDepartment,
        defaultDesignation,
      });

      setImportProgress(80);
      setImportSummary({
        success: result.data.success,
        failed: result.data.failed,
        errors: result.data.errors,
      });
      setImportProgress(100);
      setImportSuccess(true);

      setTimeout(() => {
        setSnackbar({
          open: true,
          message: `Import completed: ${result.data.success} employees imported, ${result.data.failed} failed`,
          severity: result.data.failed > 0 ? 'warning' : 'success'
        });
      }, 1000);

    } catch (error: any) {
      console.error('Import error:', error);
      setImportError(error.message || 'Import failed');
      setSnackbar({
        open: true,
        message: error.message || 'Import failed',
        severity: 'error'
      });
      setImportSuccess(false);
    } finally {
      setImporting(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        dateofBirth: '2024-01-01',
        gender: "male",
        department: "Engineering",
        designation: "Software Engineer",
        position: "Developer",
        joiningDate: "2024-01-01",
        workLocation: "New York",
        workMode: "hybrid",
        ctc: "75000"
      }
    ];
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'employee_import_template.xlsx');
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const blob = await exportEmployees(exportFormat, {
        department: selectedDepartment !== 'all' ? selectedDepartment : undefined,
        status: getTabStatusFilter() !== 'all' ? getTabStatusFilter() : selectedStatus !== 'all' ? selectedStatus : undefined,
        search: debouncedSearch || undefined,
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      const date = new Date().toISOString().split('T')[0];
      const extension = exportFormat === 'xlsx' ? 'xlsx' : 'csv';
      link.setAttribute('download', `employees_export_${date}.${extension}`);
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setSnackbar({ open: true, message: 'Export completed successfully', severity: 'success' });
    } catch (error: any) {
      setSnackbar({ open: true, message: error.message || 'Export failed', severity: 'error' });
    } finally {
      setExporting(false);
    }
  };

  const handleExportSelected = async () => {
    if (selectedEmployees.length === 0) {
      setSnackbar({ open: true, message: 'No employees selected', severity: 'warning' });
      return;
    }

    setExporting(true);
    try {
      const blob = await exportSelectedEmployees(selectedEmployees, exportFormat);
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const date = new Date().toISOString().split('T')[0];
      const extension = exportFormat === 'xlsx' ? 'xlsx' : 'csv';
      link.setAttribute('download', `selected_employees_${date}.${extension}`);

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setSnackbar({
        open: true,
        message: `${selectedEmployees.length} employees exported successfully`,
        severity: 'success'
      });

    } catch (error: any) {
      setSnackbar({ open: true, message: error.message || 'Export failed', severity: 'error' });
    } finally {
      setExporting(false);
    }
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedEmployees(getTabFilteredEmployees().map((emp) => emp._id));
    } else {
      setSelectedEmployees([]);
    }
  };

  const handleExportMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setExportMenuAnchor(event.currentTarget);
  };

  const handleExportMenuClose = () => {
    setExportMenuAnchor(null);
  };

  const handleExportWithFormat = (format: 'csv' | 'xlsx') => {
    setExportFormat(format);
    setExportMenuAnchor(null);
    handleExport();
  };

  const handleSelectEmployee = (id: string) => {
    setSelectedEmployees((prev) => prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id]);
  };

  const handleBulkDelete = async () => {
    if (selectedEmployees.length === 0) return;
    
    try {
      await bulkDeleteEmployees(selectedEmployees);
      setSnackbar({ open: true, message: `${selectedEmployees.length} employees deleted successfully`, severity: 'success' });
      setSelectedEmployees([]);
    } catch (error: any) {
      setSnackbar({ open: true, message: error.message || 'Failed to delete employees', severity: 'error' });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('all');
    setSelectedLocation('All Locations');
    setSelectedStatus('all');
    setAdvancedFilters({ minSalary: '', maxSalary: '', joinDateFrom: '', joinDateTo: '', skills: [], managers: [] });
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setPage(0);
  };

  const getStatusChip = (status: string) => {
    const statusMap: any = { 
      active: { color: 'success', label: 'Active' }, 
      inactive: { color: 'error', label: 'Inactive' }, 
      onboarding: { color: 'info', label: 'Onboarding' }, 
      probation: { color: 'warning', label: 'Probation' }, 
      suspended: { color: 'warning', label: 'Suspended' }, 
      pending: { color: 'warning', label: 'Pending' } 
    };
    return statusMap[status] || { color: 'default', label: status };
  };

  const getTabFilteredEmployees = () => {
    const tabStatus = { 0: 'all', 1: 'active', 2: 'onboarding', 3: 'probation', 4: 'inactive' }[tabValue];
    return tabStatus === 'all' ? filteredEmployees : filteredEmployees.filter(emp => emp.status === tabStatus);
  };

  const downloadErrorReport = () => {
    if (!importSummary?.errors || importSummary.errors.length === 0) return;

    const errorReport = importSummary.errors.map((err: any) => ({
      'Row Number': err.row,
      'Email': err.email,
      'Error': err.error
    }));

    const ws = XLSX.utils.json_to_sheet(errorReport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Error Report');
    XLSX.writeFile(wb, `import_errors_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="600">Employees</Typography>
          <Typography variant="body1" color="text.secondary">Manage your team members and their information</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<ImportIcon />} onClick={() => setImportDialog(true)}>Import</Button>
          <Button
            variant="outlined"
            startIcon={exporting ? <CircularProgress size={20} /> : <ExportIcon />}
            onClick={handleExportMenuOpen}
            disabled={exporting}
          >
            {exporting ? 'Exporting...' : 'Export'}
          </Button>
          <Menu anchorEl={exportMenuAnchor} open={Boolean(exportMenuAnchor)} onClose={handleExportMenuClose}>
            <MenuItem onClick={() => handleExportWithFormat('csv')}>
              <ListItemIcon><DescriptionIcon fontSize="small" /></ListItemIcon>
              <ListItemText>Export as CSV</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => handleExportWithFormat('xlsx')}>
              <ListItemIcon><FolderZipIcon fontSize="small" /></ListItemIcon>
              <ListItemText>Export as Excel (XLSX)</ListItemText>
            </MenuItem>
          </Menu>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setSelectedEmployee(null); setAddEmployeeDialog(true); }}>Add Employee</Button>
        </Box>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="All Employees" />
          <Tab label="Active" />
          <Tab label="Onboarding" />
          <Tab label="Probation" />
          <Tab label="Inactive" />
        </Tabs>
      </Box>

      <Box sx={{ mt: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField 
          placeholder="Search employees..." 
          value={searchQuery} 
          onChange={handleSearch} 
          sx={{ flex: 1, minWidth: 300 }}
          InputProps={{ 
            startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>, 
            endAdornment: searchQuery && <IconButton size="small" onClick={() => setSearchQuery('')}><CloseIcon /></IconButton> 
          }} 
        />
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Department</InputLabel>
          <Select value={selectedDepartment} label="Department" onChange={(e) => setSelectedDepartment(e.target.value)}>
            <MenuItem value="all">All Departments</MenuItem>
            {departments.map((dept: any) => <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 130 }}>
          <InputLabel>Status</InputLabel>
          <Select value={selectedStatus} label="Status" onChange={(e) => setSelectedStatus(e.target.value)}>
            {statuses.map((status) => <MenuItem key={status.value} value={status.value}>{status.label}</MenuItem>)}
          </Select>
        </FormControl>
        <Button variant="outlined" startIcon={<FilterIcon />} onClick={() => setFilterDrawerOpen(true)}>Advanced Filters</Button>
        {(searchQuery || selectedDepartment !== 'all' || selectedStatus !== 'all') && <Button variant="text" onClick={resetFilters}>Clear Filters</Button>}
      </Box>

      {selectedEmployees.length > 0 && (
        <Paper sx={{ mb: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography><strong>{selectedEmployees.length}</strong> employees selected</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button size="small" startIcon={<ExportIcon />} onClick={handleExportSelected}>Export Selected</Button>
              <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={handleBulkDelete}>Delete Selected</Button>
            </Box>
          </Box>
        </Paper>
      )}

      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="body2" color="text.secondary">Showing {getTabFilteredEmployees().length} employees</Typography>
      </Box>

      {employeesLoading && (
        <Box sx={{ width: '100%', mb: 2 }}>
          <LinearProgress />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
            Loading employees...
          </Typography>
        </Box>
      )}
      
      {employeesError && (
        <Alert severity="error" sx={{ mb: 2 }} action={<Button color="inherit" size="small" onClick={() => fetchEmployees()}>Retry</Button>}>
          {employeesError}
        </Alert>
      )}

      {!employeesLoading && viewMode === 'table' && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox 
                    checked={selectedEmployees.length === getTabFilteredEmployees().length && getTabFilteredEmployees().length > 0} 
                    indeterminate={selectedEmployees.length > 0 && selectedEmployees.length < getTabFilteredEmployees().length} 
                    onChange={handleSelectAll} 
                  />
                </TableCell>
                <TableCell>Employee</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Position</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Join Date</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {getTabFilteredEmployees().slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((employee) => {
                const status = getStatusChip(employee.status);
                return (
                  <TableRow key={employee._id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox checked={selectedEmployees.includes(employee._id)} onChange={() => handleSelectEmployee(employee._id)} />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                          {employee?.firstName?.charAt(0)}{employee?.lastName?.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="500">{employee.firstName} {employee.lastName}</Typography>
                          <Typography variant="caption" color="text.secondary">{employee.email}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>{employee.position}</TableCell>
                    <TableCell>{employee.currentAddress?.city}</TableCell>
                    <TableCell>
                      <Chip label={status.label} color={status.color as any} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell>{employee.joiningDate?.split('T')[0]}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={(e) => handleEmployeeMenuOpen(e, employee)}>
                        <MoreIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <TablePagination 
            rowsPerPageOptions={[5, 10, 25, 50]} 
            component="div" 
            count={getTabFilteredEmployees().length} 
            rowsPerPage={rowsPerPage} 
            page={page} 
            onPageChange={handleChangePage} 
            onRowsPerPageChange={handleChangeRowsPerPage} 
          />
        </TableContainer>
      )}

      <Menu anchorEl={employeeMenuAnchor} open={Boolean(employeeMenuAnchor)} onClose={handleEmployeeMenuClose}>
        <MenuItem onClick={handleViewEmployee}>
          <ListItemIcon><ViewIcon fontSize="small" /></ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleEditEmployee}>
          <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteEmployee}>
          <ListItemIcon><DeleteIcon fontSize="small" color="error" /></ListItemIcon>
          <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
        </MenuItem>
      </Menu>

      <Drawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
        <Box sx={{ width: 400, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6">Advanced Filters</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <Stack spacing={3}>
            <Typography variant="subtitle2">Salary Range</Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <TextField 
                  label="Min Salary" 
                  value={advancedFilters.minSalary} 
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, minSalary: e.target.value })} 
                  InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} 
                  size="small" 
                  fullWidth 
                />
              </Grid>
              <Grid size={6}>
                <TextField 
                  label="Max Salary" 
                  value={advancedFilters.maxSalary} 
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, maxSalary: e.target.value })} 
                  InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} 
                  size="small" 
                  fullWidth 
                />
              </Grid>
            </Grid>
            <Divider />
            <Typography variant="subtitle2">Join Date Range</Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <TextField 
                  label="From" 
                  type="date" 
                  value={advancedFilters.joinDateFrom} 
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateFrom: e.target.value })} 
                  InputLabelProps={{ shrink: true }} 
                  size="small" 
                  fullWidth 
                />
              </Grid>
              <Grid size={6}>
                <TextField 
                  label="To" 
                  type="date" 
                  value={advancedFilters.joinDateTo} 
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateTo: e.target.value })} 
                  InputLabelProps={{ shrink: true }} 
                  size="small" 
                  fullWidth 
                />
              </Grid>
            </Grid>
            <Divider />
            <Typography variant="subtitle2">Skills</Typography>
            <Autocomplete 
              multiple 
              options={['React', 'Node.js', 'Python', 'TypeScript', 'Java', 'AWS']} 
              value={advancedFilters.skills} 
              onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, skills: newValue })} 
              renderInput={(params) => <TextField {...params} placeholder="Select skills" size="small" />} 
            />
            <Divider />
            <Typography variant="subtitle2">Managers</Typography>
            <Autocomplete 
              multiple 
              options={['Sarah Johnson', 'Michael Chen', 'Emily Brown', 'David Wilson']} 
              value={advancedFilters.managers} 
              onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, managers: newValue })} 
              renderInput={(params) => <TextField {...params} placeholder="Select managers" size="small" />} 
            />
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button fullWidth variant="outlined" onClick={() => setAdvancedFilters({ minSalary: '', maxSalary: '', joinDateFrom: '', joinDateTo: '', skills: [], managers: [] })}>
                Reset
              </Button>
              <Button fullWidth variant="contained" onClick={() => setFilterDrawerOpen(false)}>
                Apply
              </Button>
            </Box>
          </Stack>
        </Box>
      </Drawer>

      <Dialog
        open={addEmployeeDialog}
        onClose={() => {
          setAddEmployeeDialog(false);
          setActiveStep(0);
          setCreatedEmployeeId(null);
          setSelectedEmployee(null);
        }}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}
      >
        <Box sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`, p: 3, color: 'white' }}>
          <DialogTitle sx={{ p: 0, mb: 1, color: 'white' }}>
            {selectedEmployee ? 'Update Employee Details' : 'Add New Employee'}
          </DialogTitle>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {selectedEmployee ? 'Edit employee information and update their profile' : 'Fill in the details below to add a new team member'}
          </Typography>
        </Box>

        <Box sx={{ px: 3, pt: 2 }}>
          <Stepper activeStep={activeStep}>
            <Step><StepLabel>Personal Info</StepLabel></Step>
            <Step><StepLabel>Professional</StepLabel></Step>
            <Step><StepLabel>Address & Contact</StepLabel></Step>
            <Step><StepLabel>Bank & Emergency</StepLabel></Step>
            <Step><StepLabel>Account & Security</StepLabel></Step>
          </Stepper>
        </Box>

        <DialogContent dividers sx={{ overflowY: 'auto' }}>
          {activeStep === 0 && (
            <Grid container spacing={3}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600}>
                  <PersonIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Mandatory Information
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="First Name *" 
                  value={formData.firstName} 
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Last Name *" 
                  value={formData.lastName} 
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Email *" 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Phone *" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Date of Birth" 
                  type="date" 
                  value={formData.dateOfBirth} 
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} 
                  InputLabelProps={{ shrink: true }} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Gender</InputLabel>
                  <Select 
                    value={formData.gender} 
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })} 
                    label="Gender"
                  >
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Marital Status</InputLabel>
                  <Select
                    value={formData.maritalStatus || ''}
                    onChange={(e) => {
                      const newMaritalStatus = e.target.value;
                      setFormData({
                        ...formData,
                        maritalStatus: newMaritalStatus,
                        anniversaryDate: newMaritalStatus === 'married' ? formData.anniversaryDate : ''
                      });
                    }}
                    label="Marital Status"
                  >
                    <MenuItem value="single">Single</MenuItem>
                    <MenuItem value="married">Married</MenuItem>
                    <MenuItem value="divorced">Divorced</MenuItem>
                    <MenuItem value="widowed">Widowed</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              {formData.maritalStatus === 'married' && (
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Anniversary Date"
                    type="date"
                    value={formData.anniversaryDate || ''}
                    onChange={(e) => setFormData({ ...formData, anniversaryDate: e.target.value })}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    helperText="Date of marriage/wedding anniversary"
                  />
                </Grid>
              )}
            </Grid>
          )}

          {activeStep === 1 && (
            <Grid container spacing={3}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600}>
                  <WorkIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Professional Information
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Alternative Phone" 
                  value={formData.alternativePhone} 
                  onChange={(e) => setFormData({ ...formData, alternativePhone: e.target.value })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Employee ID" 
                  value={formData.employeeId} 
                  onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })} 
                  fullWidth 
                  disabled={!!selectedEmployee} 
                  helperText={selectedEmployee ? "Cannot be changed" : "Auto-generated if empty"} 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Designation *" 
                  value={formData.designation} 
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Position *" 
                  value={formData.position} 
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth required>
                  <InputLabel>Department *</InputLabel>
                  <Select 
                    value={formData.department} 
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })} 
                    label="Department *"
                  >
                    {departments.map((dept: any) => <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Employment Type</InputLabel>
                  <Select 
                    value={formData.employeeType} 
                    onChange={(e) => setFormData({ ...formData, employeeType: e.target.value })}
                    label="Employment Type"
                  >
                    <MenuItem value="permanent">Permanent</MenuItem>
                    <MenuItem value="contract">Contract</MenuItem>
                    <MenuItem value="intern">Intern</MenuItem>
                    <MenuItem value="temporary">Temporary</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Joining Date *" 
                  type="date" 
                  value={formData.joiningDate} 
                  onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })} 
                  InputLabelProps={{ shrink: true }} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Experience (years)" 
                  type="number" 
                  value={formData.experience} 
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Reporting Manager" 
                  value={formData.reportingManager} 
                  onChange={(e) => setFormData({ ...formData, reportingManager: e.target.value })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Work Location *" 
                  value={formData.workLocation} 
                  onChange={(e) => setFormData({ ...formData, workLocation: e.target.value })} 
                  fullWidth 
                  required 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Work Mode</InputLabel>
                  <Select 
                    value={formData.workMode} 
                    onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}
                    label="Work Mode"
                  >
                    <MenuItem value="onsite">Onsite</MenuItem>
                    <MenuItem value="remote">Remote</MenuItem>
                    <MenuItem value="hybrid">Hybrid</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="CTC (Annual Salary)" 
                  value={formData.ctc} 
                  onChange={(e) => setFormData({ ...formData, ctc: e.target.value })} 
                  fullWidth 
                  InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }} 
                />
              </Grid>
              <Grid size={12}>
                <TextField 
                  label="Skills" 
                  placeholder="React, Node.js, TypeScript" 
                  value={formData.skills} 
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })} 
                  fullWidth 
                  helperText="Separate skills with commas" 
                  multiline 
                  rows={2} 
                />
              </Grid>
              <Grid size={12}>
                <TextField 
                  label="Certifications" 
                  placeholder="AWS Certified, Google Cloud" 
                  value={formData.certifications} 
                  onChange={(e) => setFormData({ ...formData, certifications: e.target.value })} 
                  fullWidth 
                  helperText="Separate certifications with commas" 
                  multiline 
                  rows={2} 
                />
              </Grid>
            </Grid>
          )}

          {activeStep === 2 && (
            <Grid container spacing={3}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600}>
                  <LocationIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Address Details
                </Typography>
              </Grid>
              <Grid size={12}>
                <TextField 
                  label="Street Address" 
                  value={formData.currentAddress.street} 
                  onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, street: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="City" 
                  value={formData.currentAddress.city} 
                  onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, city: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="State" 
                  value={formData.currentAddress.state} 
                  onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, state: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="Postal Code" 
                  value={formData.currentAddress.postalCode} 
                  onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, postalCode: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Country" 
                  value={formData.currentAddress.country} 
                  onChange={(e) => setFormData({ ...formData, currentAddress: { ...formData.currentAddress, country: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
            </Grid>
          )}

          {activeStep === 3 && (
            <Grid container spacing={3}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600}>
                  <PiggyBank style={{ mr: 1, verticalAlign: 'middle' }} /> Bank Account Details (Optional)
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Account Holder Name" 
                  value={formData.bankAccount.accountName} 
                  onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, accountName: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Account Number" 
                  value={formData.bankAccount.accountNumber} 
                  onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, accountNumber: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="Bank Name" 
                  value={formData.bankAccount.bankName} 
                  onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, bankName: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField 
                  label="IFSC Code" 
                  value={formData.bankAccount.ifscCode} 
                  onChange={(e) => setFormData({ ...formData, bankAccount: { ...formData.bankAccount, ifscCode: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}>
                  <ShieldAlert fontSize="small" style={{ mr: 1, verticalAlign: 'middle' }} /> Emergency Contact (Optional)
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="Contact Name" 
                  value={formData.emergencyContact.name} 
                  onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, name: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="Relationship" 
                  value={formData.emergencyContact.relationship} 
                  onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, relationship: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField 
                  label="Phone Number" 
                  value={formData.emergencyContact.phone} 
                  onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, phone: e.target.value } })} 
                  fullWidth 
                />
              </Grid>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }}>
                  <DescriptionIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> Documents (Optional)
                </Typography>
              </Grid>
              <Grid size={12}>
                <Button variant="outlined" component="label" startIcon={<FileUploadIcon />}>
                  Upload Document
                  <input type="file" hidden accept=".pdf,.doc,.docx" />
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                  Supported: PDF, DOC, DOCX. Max 5MB
                </Typography>
              </Grid>
            </Grid>
          )}

          {activeStep === 4 && (
            <Grid container spacing={3}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={600}>
                  <LockIcon style={{ mr: 1, verticalAlign: 'middle' }} /> Account Status
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select 
                    value={formData.status} 
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    label="Status"
                  >
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="inactive">Inactive</MenuItem>
                    <MenuItem value="onboarding">Onboarding</MenuItem>
                    <MenuItem value="probation">Probation</MenuItem>
                    <MenuItem value="suspended">Suspended</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControlLabel 
                  control={
                    <Checkbox 
                      checked={formData.isVerified} 
                      onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })} 
                    />
                  } 
                  label="Email Verified" 
                />
              </Grid>
              {!selectedEmployee && (
                <>
                  <Grid size={12}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      <LockIcon style={{ mr: 1, verticalAlign: 'middle' }} /> Set Password
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField 
                      label="Password" 
                      type="password" 
                      fullWidth 
                      required 
                      helperText="Minimum 8 characters with 1 uppercase and 1 number" 
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField 
                      label="Confirm Password" 
                      type="password" 
                      fullWidth 
                      required 
                    />
                  </Grid>
                </>
              )}
              {selectedEmployee && (
                <Grid size={12}>
                  <Alert severity="info">
                    Fields marked with * are required. Company Code and Employee ID cannot be modified.
                  </Alert>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Button onClick={() => setAddEmployeeDialog(false)} variant="outlined">Cancel</Button>
          <Box sx={{ flex: 1 }} />
          <Button onClick={() => setActiveStep((prev) => prev - 1)} disabled={activeStep === 0} variant="outlined">
            Back
          </Button>
          {activeStep === 4 ? (
            <Button 
              variant="contained" 
              onClick={handleFormSubmit} 
              disabled={updateLoading} 
              sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` }}
            >
              {updateLoading ? (selectedEmployee ? 'Updating...' : 'Adding...') : (selectedEmployee ? 'Update Employee' : 'Add Employee')}
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={updateLoading}
            >
              {updateLoading && activeStep === 0 && !selectedEmployee ? 'Creating...' : 'Next'}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Import Dialog */}
      <Dialog open={importDialog} onClose={() => setImportDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FileUploadIcon color="primary" />
            <Typography variant="h6">Import Employees</Typography>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={3}>
            {!importFile ? (
              <>
                <Box
                  sx={{
                    border: `2px dashed ${theme.palette.divider}`,
                    borderRadius: 3,
                    p: 4,
                    textAlign: 'center',
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: theme.palette.primary.main,
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    }
                  }}
                >
                  <input type="file" accept=".csv,.xlsx,.xls" id="import-file" style={{ display: 'none' }} onChange={handleFileUpload} />
                  <label htmlFor="import-file" style={{ cursor: 'pointer' }}>
                    <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                      <FileUploadIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Typography variant="h6">Click to upload or drag and drop</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      CSV, Excel files (XLSX, XLS) up to 10MB
                    </Typography>
                  </label>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={downloadTemplate}
                    sx={{ mt: 2 }}
                  >
                    Download Sample Template
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Chip icon={<DescriptionIcon />} label="CSV" variant="outlined" />
                  <Chip icon={<FolderZipIcon />} label="XLSX" variant="outlined" />
                  <Chip icon={<FolderZipIcon />} label="XLS" variant="outlined" />
                </Box>

                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={500}>Template includes:</Typography>
                  <Typography variant="caption" color="text.secondary">
                    First Name, Last Name, Email, Phone, Department, Designation, Position, Employee ID, Joining Date, CTC, Work Location
                  </Typography>
                </Alert>
              </>
            ) : importing ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <CircularProgress size={60} sx={{ mb: 2 }} />
                <Typography variant="h6">Importing Employees...</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Please wait while we process your file
                </Typography>
                <LinearProgress variant="determinate" value={importProgress} sx={{ mt: 3, height: 8, borderRadius: 4 }} />
                <Typography variant="body2" sx={{ mt: 1 }}>{importProgress}% complete</Typography>
              </Box>
            ) : importSuccess ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>Import Successful!</Typography>
                <Typography variant="body2" color="text.secondary">
                  {importSummary?.success || importPreview.length} employees imported successfully
                  {importSummary?.failed > 0 && `, ${importSummary.failed} failed`}
                </Typography>
                {importSummary?.failed > 0 && (
                  <Button
                    size="small"
                    variant="text"
                    sx={{ mt: 1 }}
                    onClick={downloadErrorReport}
                  >
                    Download Error Report
                  </Button>
                )}
              </Box>
            ) : (
              <>
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="body2" fontWeight={500}>File: {importFile?.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Size: {((importFile?.size || 0) / 1024).toFixed(2)} KB •
                        Records found: {importPreview.length}
                      </Typography>
                    </Box>
                    <IconButton size="small" onClick={() => setImportFile(null)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Alert>

                {importPreview.length > 0 && (
                  <Paper variant="outlined" sx={{ p: 2, maxHeight: 300, overflow: 'auto' }}>
                    <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                      Preview (first 5 rows):
                    </Typography>
                    <Table size="small" sx={{ '& td, & th': { fontSize: '0.75rem', py: 0.5 } }}>
                      <TableHead>
                        <TableRow>
                          {Object.keys(importPreview[0] || {})
                            .filter(key => key !== '_validation')
                            .map(key => (
                              <TableCell key={key} sx={{ fontWeight: 600 }}>{key}</TableCell>
                            ))}
                          <TableCell sx={{ fontWeight: 600 }}>Valid</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {importPreview.map((row, idx) => (
                          <TableRow key={idx}>
                            {Object.entries(row)
                              .filter(([key]) => key !== '_validation')
                              .map(([key, value]) => {
                                let displayValue = '—';
                                if (value !== null && value !== undefined) {
                                  if (typeof value === 'string') {
                                    displayValue = value.length > 30 ? `${value.substring(0, 30)}...` : value;
                                  } else if (typeof value === 'number') {
                                    displayValue = value.toString();
                                  } else if (typeof value === 'boolean') {
                                    displayValue = value ? 'Yes' : 'No';
                                  } else if (value instanceof Date) {
                                    displayValue = value.toLocaleDateString();
                                  } else if (typeof value === 'object') {
                                    displayValue = JSON.stringify(value).substring(0, 30);
                                  } else {
                                    displayValue = String(value).substring(0, 30);
                                  }
                                }
                                return (
                                  <TableCell key={key}>
                                    {displayValue}
                                  </TableCell>
                                );
                              })}
                            <TableCell>
                              {row._validation?.isValid ? (
                                <CheckCircleIcon color="success" sx={{ fontSize: 16 }} />
                              ) : (
                                <Error color="error" sx={{ fontSize: 16 }} />
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Paper>
                )}

                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <BusinessIcon fontSize="small" color="primary" />
                    Default Department & Designation
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                    Assign employees without department/designation to these defaults
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Default Department</InputLabel>
                        <Select
                          value={defaultDepartment}
                          label="Default Department"
                          onChange={(e) => setDefaultDepartment(e.target.value)}
                        >
                          <MenuItem value="">None (leave as is)</MenuItem>
                          {departments.map((dept: any) => (
                            <MenuItem key={dept._id} value={dept.name}>{dept.name}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Default Designation</InputLabel>
                        <Select
                          value={defaultDesignation}
                          label="Default Designation"
                          onChange={(e) => setDefaultDesignation(e.target.value)}
                        >
                          <MenuItem value="">None (leave as is)</MenuItem>
                          {designations.map((desig: any) => (
                            <MenuItem key={desig._id} value={desig.name}>{desig.name}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Paper>

                {importOption === 'replace' && (
                  <Alert severity="warning" sx={{ borderRadius: 2 }}>
                    <Typography variant="body2" fontWeight={500}>⚠️ Warning: Replace All Employees</Typography>
                    <Typography variant="caption" color="text.secondary">
                      This will remove all existing employees and replace them with the imported data.
                      This action cannot be undone.
                    </Typography>
                  </Alert>
                )}
              </>
            )}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Button onClick={() => setImportDialog(false)} variant="outlined">
            Cancel
          </Button>
          {importFile && !importing && !importSuccess && (
            <Button
              variant="contained"
              onClick={handleImport}
              startIcon={<ImportUpIcon />}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                '&:hover': {
                  background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
                }
              }}
            >
              Start Import
            </Button>
          )}
          {importSuccess && (
            <Button variant="contained" onClick={() => {
              setImportDialog(false);
              setImportFile(null);
              setImportSuccess(false);
              setImportPreview([]);
              setImportProgress(0);
              fetchEmployees();
            }}>
              Done
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={() => setSnackbar({ ...snackbar, open: false })} 
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity as any} variant="filled">{snackbar.message}</Alert>
      </Snackbar>

      <EmployeeDetailModal 
        open={viewModalOpen} 
        onClose={() => { setViewModalOpen(false); setViewEmployee(null); }} 
        employee={viewEmployee} 
      />

      {/* Temp Password Dialog */}
      <Dialog
        open={tempPasswordDialog.open}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ p: 0 }}>
          <Box sx={{
            background: `linear-gradient(135deg, ${theme.palette.success.dark}, ${theme.palette.success.main})`,
            p: 3, color: 'white', borderRadius: '12px 12px 0 0',
            display: 'flex', alignItems: 'center', gap: 1.5,
          }}>
            <CheckCircleIcon sx={{ fontSize: 32 }} />
            <Box>
              <Typography variant="h6" fontWeight={700}>Employee Added!</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>Share these credentials with the employee</Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" fontWeight={600}>Save this password now</Typography>
            <Typography variant="caption">It will not be shown again after you close this dialog.</Typography>
          </Alert>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                {tempPasswordDialog.employeeName?.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600}>{tempPasswordDialog.employeeName}</Typography>
                <Typography variant="caption" color="text.secondary">{tempPasswordDialog.email}</Typography>
              </Box>
            </Box>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.03) }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Login Email</Typography>
                <Typography variant="body2" fontWeight={600}>{tempPasswordDialog.email}</Typography>
              </Box>
              <IconButton
                size="small"
                onClick={() => {
                  navigator.clipboard.writeText(tempPasswordDialog.email);
                  setSnackbar({ open: true, message: 'Email copied!', severity: 'success' });
                }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Box>

            <Divider sx={{ my: 1.5 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Temporary Password</Typography>
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ letterSpacing: 3, fontFamily: 'monospace', color: theme.palette.primary.main }}
                >
                  {tempPasswordDialog.password}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={() => {
                  navigator.clipboard.writeText(tempPasswordDialog.password);
                  setSnackbar({ open: true, message: 'Password copied!', severity: 'success' });
                }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Box>
          </Paper>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'block' }}>
            💡 Ask the employee to change this password after their first login.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, pt: 0, gap: 1 }}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={<ContentCopyIcon />}
            onClick={() => {
              navigator.clipboard.writeText(
                `Login: ${tempPasswordDialog.email}\nPassword: ${tempPasswordDialog.password}`
              );
              setSnackbar({ open: true, message: 'Credentials copied!', severity: 'success' });
            }}
          >
            Copy Both
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setTempPasswordDialog({ open: false, password: '', employeeName: '', email: '' })}
          >
            Done
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}