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
  FormGroup,
  Checkbox,
  Autocomplete,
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
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CSVLink } from 'react-csv';
import * as XLSX from 'xlsx';

// Mock data for employees
const mockEmployees = [
  {
    id: 'EMP001',
    name: 'John Smith',
    email: 'john.smith@company.com',
    phone: '+1 234-567-8901',
    department: 'Engineering',
    position: 'Senior Developer',
    location: 'New York',
    status: 'active',
    joinDate: '2023-01-15',
    salary: '$95,000',
    manager: 'Sarah Johnson',
    avatar: null,
    skills: ['React', 'Node.js', 'TypeScript'],
  },
  {
    id: 'EMP002',
    name: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    phone: '+1 234-567-8902',
    department: 'Engineering',
    position: 'Engineering Manager',
    location: 'New York',
    status: 'active',
    joinDate: '2022-03-10',
    salary: '$145,000',
    manager: 'Michael Chen',
    avatar: null,
    skills: ['Leadership', 'Architecture', 'Python'],
  },
  {
    id: 'EMP003',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1 234-567-8903',
    department: 'Product',
    position: 'Product Manager',
    location: 'San Francisco',
    status: 'active',
    joinDate: '2023-06-20',
    salary: '$125,000',
    manager: 'Emily Brown',
    avatar: null,
    skills: ['Product Strategy', 'Agile', 'Analytics'],
  },
  {
    id: 'EMP004',
    name: 'Emily Brown',
    email: 'emily.b@company.com',
    phone: '+1 234-567-8904',
    department: 'Marketing',
    position: 'Marketing Director',
    location: 'Chicago',
    status: 'active',
    joinDate: '2022-11-05',
    salary: '$135,000',
    manager: 'David Wilson',
    avatar: null,
    skills: ['Digital Marketing', 'SEO', 'Content Strategy'],
  },
  {
    id: 'EMP005',
    name: 'David Wilson',
    email: 'david.w@company.com',
    phone: '+1 234-567-8905',
    department: 'Sales',
    position: 'Sales Manager',
    location: 'Chicago',
    status: 'inactive',
    joinDate: '2023-04-12',
    salary: '$115,000',
    manager: 'Sarah Johnson',
    avatar: null,
    skills: ['Sales Strategy', 'Negotiation', 'CRM'],
  },
  {
    id: 'EMP006',
    name: 'Lisa Anderson',
    email: 'lisa.a@company.com',
    phone: '+1 234-567-8906',
    department: 'HR',
    position: 'HR Specialist',
    location: 'New York',
    status: 'active',
    joinDate: '2024-01-08',
    salary: '$85,000',
    manager: 'Robert Taylor',
    avatar: null,
    skills: ['Recruitment', 'Employee Relations', 'HRIS'],
  },
  {
    id: 'EMP007',
    name: 'Robert Taylor',
    email: 'robert.t@company.com',
    phone: '+1 234-567-8907',
    department: 'Finance',
    position: 'Financial Analyst',
    location: 'San Francisco',
    status: 'active',
    joinDate: '2023-09-18',
    salary: '$105,000',
    manager: 'Emily Brown',
    avatar: null,
    skills: ['Financial Analysis', 'Excel', 'Forecasting'],
  },
  {
    id: 'EMP008',
    name: 'Jennifer Lee',
    email: 'jennifer.l@company.com',
    phone: '+1 234-567-8908',
    department: 'Engineering',
    position: 'UI/UX Designer',
    location: 'New York',
    status: 'active',
    joinDate: '2023-07-22',
    salary: '$95,000',
    manager: 'Sarah Johnson',
    avatar: null,
    skills: ['UI Design', 'Figma', 'User Research'],
  },
];

// Department options
const departments = [
  'All Departments',
  'Engineering',
  'Product',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
  'Customer Support',
];

// Location options
const locations = [
  'All Locations',
  'New York',
  'San Francisco',
  'Chicago',
  'Austin',
  'Seattle',
  'Boston',
  'Remote',
];

// Status options
const statuses = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'inactive', label: 'Inactive', color: 'error' },
  { value: 'onboarding', label: 'Onboarding', color: 'info' },
  { value: 'probation', label: 'Probation', color: 'warning' },
];

// Tab options
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`employee-tabpanel-${index}`}
      aria-labelledby={`employee-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function EmployeesPage() {
  const theme = useTheme();
  const router = useRouter();
  
  // State management
  const [employees, setEmployees] = useState(mockEmployees);
  const [filteredEmployees, setFilteredEmployees] = useState(mockEmployees);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [employeeMenuAnchor, setEmployeeMenuAnchor] = useState<null | HTMLElement>(null);
  const [addEmployeeDialog, setAddEmployeeDialog] = useState(false);
  const [importDialog, setImportDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importProgress, setImportProgress] = useState(0);
  const [importing, setImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importPreview, setImportPreview] = useState<any[]>([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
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

  // Filter employees based on search and filters
  useEffect(() => {
    let filtered = employees;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (emp) =>
          emp.name.toLowerCase().includes(query) ||
          emp.email.toLowerCase().includes(query) ||
          emp.id.toLowerCase().includes(query) ||
          emp.position.toLowerCase().includes(query) ||
          emp.department.toLowerCase().includes(query)
      );
    }

    // Department filter
    if (selectedDepartment !== 'All Departments') {
      filtered = filtered.filter((emp) => emp.department === selectedDepartment);
    }

    // Location filter
    if (selectedLocation !== 'All Locations') {
      filtered = filtered.filter((emp) => emp.location === selectedLocation);
    }

    // Status filter
    if (selectedStatus !== 'all') {
      filtered = filtered.filter((emp) => emp.status === selectedStatus);
    }

    // Advanced filters
    if (advancedFilters.minSalary) {
      const min = parseInt(advancedFilters.minSalary.replace(/[^0-9]/g, ''));
      filtered = filtered.filter((emp) => {
        const salary = parseInt(emp.salary.replace(/[^0-9]/g, ''));
        return salary >= min;
      });
    }

    if (advancedFilters.maxSalary) {
      const max = parseInt(advancedFilters.maxSalary.replace(/[^0-9]/g, ''));
      filtered = filtered.filter((emp) => {
        const salary = parseInt(emp.salary.replace(/[^0-9]/g, ''));
        return salary <= max;
      });
    }

    if (advancedFilters.joinDateFrom) {
      filtered = filtered.filter((emp) => emp.joinDate >= advancedFilters.joinDateFrom);
    }

    if (advancedFilters.joinDateTo) {
      filtered = filtered.filter((emp) => emp.joinDate <= advancedFilters.joinDateTo);
    }

    if (advancedFilters.skills.length > 0) {
      filtered = filtered.filter((emp) =>
        emp.skills.some((skill) => advancedFilters.skills.includes(skill))
      );
    }

    if (advancedFilters.managers.length > 0) {
      filtered = filtered.filter((emp) => advancedFilters.managers.includes(emp.manager));
    }

    setFilteredEmployees(filtered);
    setPage(0);
  }, [employees, searchQuery, selectedDepartment, selectedLocation, selectedStatus, advancedFilters]);

  // Handle search
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  // Handle pagination
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Handle employee menu
  const handleEmployeeMenuOpen = (event: React.MouseEvent<HTMLElement>, employee: any) => {
    setEmployeeMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleEmployeeMenuClose = () => {
    setEmployeeMenuAnchor(null);
  };

  // Handle employee actions
  const handleViewEmployee = () => {
    if (selectedEmployee) {
      router.push(`/dashboard/employees/${selectedEmployee.id}`);
    }
    handleEmployeeMenuClose();
  };

  const handleEditEmployee = () => {
    if (selectedEmployee) {
      setAddEmployeeDialog(true);
    }
    handleEmployeeMenuClose();
  };

  const handleDeleteEmployee = () => {
    if (selectedEmployee) {
      setEmployees(employees.filter((emp) => emp.id !== selectedEmployee.id));
      setSnackbar({
        open: true,
        message: `Employee ${selectedEmployee.name} deleted successfully`,
        severity: 'success',
      });
    }
    handleEmployeeMenuClose();
  };

  // Handle import
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImportFile(file);
      
      // Preview file contents
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const json = XLSX.utils.sheet_to_json(worksheet);
          setImportPreview(json.slice(0, 5)); // Preview first 5 rows
        } catch (error) {
          setImportError('Failed to parse file. Please check the format.');
        }
      };
      reader.readAsBinaryString(file);
    }
  };

  const handleImport = () => {
    if (!importFile) return;

    setImporting(true);
    setImportProgress(0);

    // Simulate import progress
    const interval = setInterval(() => {
      setImportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setImporting(false);
          setImportSuccess(true);
          setTimeout(() => {
            setImportDialog(false);
            setImportSuccess(false);
            setImportFile(null);
            setImportPreview([]);
            setSnackbar({
              open: true,
              message: 'Employees imported successfully',
              severity: 'success',
            });
          }, 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Handle download template
  const downloadTemplate = () => {
    const template = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        department: 'Engineering',
        position: 'Developer',
        location: 'New York',
        joinDate: '2024-01-01',
        salary: '80000',
        manager: 'Jane Smith',
      },
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'employee_import_template.xlsx');
  };

  // Handle select all employees
  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedEmployees(filteredEmployees.map((emp) => emp.id));
    } else {
      setSelectedEmployees([]);
    }
  };

  // Handle select single employee
  const handleSelectEmployee = (id: string) => {
    setSelectedEmployees((prev) =>
      prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id]
    );
  };

  // Handle bulk actions
  const handleBulkDelete = () => {
    setEmployees(employees.filter((emp) => !selectedEmployees.includes(emp.id)));
    setSelectedEmployees([]);
    setSnackbar({
      open: true,
      message: `${selectedEmployees.length} employees deleted successfully`,
      severity: 'success',
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('All Departments');
    setSelectedLocation('All Locations');
    setSelectedStatus('all');
    setAdvancedFilters({
      minSalary: '',
      maxSalary: '',
      joinDateFrom: '',
      joinDateTo: '',
      skills: [],
      managers: [],
    });
  };

  // Get status chip color
  const getStatusChip = (status: string) => {
    const statusMap: { [key: string]: { color: 'success' | 'error' | 'warning' | 'info' | 'default', label: string } } = {
      active: { color: 'success', label: 'Active' },
      inactive: { color: 'error', label: 'Inactive' },
      onboarding: { color: 'info', label: 'Onboarding' },
      probation: { color: 'warning', label: 'Probation' },
    };
    return statusMap[status] || { color: 'default', label: status };
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="600" sx={{ color: theme.palette.text.primary }}>
            Employees
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Manage your team members and their information
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<ImportIcon />}
            onClick={() => setImportDialog(true)}
            sx={{
              borderColor: theme.palette.divider,
              '&:hover': {
                borderColor: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
              },
            }}
          >
            Import
          </Button>
          <CSVLink
            data={filteredEmployees}
            filename={`employees_export_${new Date().toISOString().split('T')[0]}.csv`}
            style={{ textDecoration: 'none' }}
          >
            <Button 
              variant="outlined" 
              startIcon={<ExportIcon />}
              sx={{
                borderColor: theme.palette.divider,
                '&:hover': {
                  borderColor: theme.palette.primary.main,
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
              }}
            >
              Export
            </Button>
          </CSVLink>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddEmployeeDialog(true)}
          >
            Add Employee
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: theme.palette.divider }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab label="All Employees" sx={{ color: theme.palette.text.primary }} />
          <Tab label="Active" sx={{ color: theme.palette.text.primary }} />
          <Tab label="Onboarding" sx={{ color: theme.palette.text.primary }} />
          <Tab label="Probation" sx={{ color: theme.palette.text.primary }} />
          <Tab label="Inactive" sx={{ color: theme.palette.text.primary }} />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        {/* Search and Filter Bar */}
        <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search employees by name, email, ID, position..."
            value={searchQuery}
            onChange={handleSearch}
            sx={{ flex: 1, minWidth: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: theme.palette.text.secondary }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchQuery('')}>
                    <CloseIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: theme.palette.text.secondary }}>Department</InputLabel>
            <Select
              value={selectedDepartment}
              label="Department"
              onChange={(e) => setSelectedDepartment(e.target.value)}
              sx={{ color: theme.palette.text.primary }}
            >
              {departments.map((dept) => (
                <MenuItem key={dept} value={dept}>
                  {dept}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: theme.palette.text.secondary }}>Location</InputLabel>
            <Select
              value={selectedLocation}
              label="Location"
              onChange={(e) => setSelectedLocation(e.target.value)}
              sx={{ color: theme.palette.text.primary }}
            >
              {locations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 130 }}>
            <InputLabel sx={{ color: theme.palette.text.secondary }}>Status</InputLabel>
            <Select
              value={selectedStatus}
              label="Status"
              onChange={(e) => setSelectedStatus(e.target.value)}
              sx={{ color: theme.palette.text.primary }}
            >
              {statuses.map((status) => (
                <MenuItem key={status.value} value={status.value}>
                  {status.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            onClick={() => setFilterDrawerOpen(true)}
            sx={{
              borderColor: theme.palette.divider,
              '&:hover': {
                borderColor: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
              },
            }}
          >
            Advanced Filters
          </Button>
          {(searchQuery || selectedDepartment !== 'All Departments' || 
            selectedLocation !== 'All Locations' || selectedStatus !== 'all') && (
            <Button variant="text" onClick={resetFilters}>
              Clear Filters
            </Button>
          )}
        </Box>

        {/* Bulk Actions */}
        {selectedEmployees.length > 0 && (
          <Paper sx={{ mb: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography sx={{ color: theme.palette.text.primary }}>
                <strong>{selectedEmployees.length}</strong> employees selected
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button size="small" startIcon={<ExportIcon />}>
                  Export Selected
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={handleBulkDelete}
                >
                  Delete Selected
                </Button>
              </Box>
            </Box>
          </Paper>
        )}

        {/* View Mode Toggle */}
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Showing {filteredEmployees.length} employees
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant={viewMode === 'table' ? 'contained' : 'outlined'}
              onClick={() => setViewMode('table')}
            >
              Table
            </Button>
            <Button
              size="small"
              variant={viewMode === 'grid' ? 'contained' : 'outlined'}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </Button>
          </Box>
        </Box>

        {/* Employee List - Table View */}
        {viewMode === 'table' && (
          <TableContainer component={Paper} sx={{ boxShadow: 2, bgcolor: theme.palette.background.paper }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedEmployees.length === filteredEmployees.length}
                      indeterminate={selectedEmployees.length > 0 && selectedEmployees.length < filteredEmployees.length}
                      onChange={handleSelectAll}
                    />
                  </TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Employee</TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Position</TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Location</TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Join Date</TableCell>
                  <TableCell align="right" sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEmployees
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((employee) => {
                    const status = getStatusChip(employee.status);
                    return (
                      <TableRow
                        key={employee.id}
                        hover
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={selectedEmployees.includes(employee.id)}
                            onChange={() => handleSelectEmployee(employee.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                              {employee.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight="500" sx={{ color: theme.palette.text.primary }}>
                                {employee.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                                {employee.email}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ color: theme.palette.text.primary }}>{employee.department}</TableCell>
                        <TableCell sx={{ color: theme.palette.text.primary }}>{employee.position}</TableCell>
                        <TableCell sx={{ color: theme.palette.text.primary }}>{employee.location}</TableCell>
                        <TableCell>
                          <Chip
                            label={status.label}
                            color={status.color}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell sx={{ color: theme.palette.text.primary }}>{employee.joinDate}</TableCell>
                        <TableCell align="right">
                          <IconButton
                            size="small"
                            onClick={(e) => handleEmployeeMenuOpen(e, employee)}
                            sx={{ color: theme.palette.text.secondary }}
                          >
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
              count={filteredEmployees.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ color: theme.palette.text.primary }}
            />
          </TableContainer>
        )}

        {/* Employee List - Grid View */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredEmployees
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((employee) => {
                const status = getStatusChip(employee.status);
                return (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={employee.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card sx={{ 
                        height: '100%', 
                        display: 'flex', 
                        flexDirection: 'column',
                        bgcolor: theme.palette.background.paper,
                        '&:hover': {
                          boxShadow: theme.shadows[8],
                        },
                      }}>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <Checkbox
                              size="small"
                              checked={selectedEmployees.includes(employee.id)}
                              onChange={() => handleSelectEmployee(employee.id)}
                            />
                            <IconButton size="small" onClick={(e) => handleEmployeeMenuOpen(e, employee)}>
                              <MoreIcon />
                            </IconButton>
                          </Box>
                          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                            <Avatar
                              sx={{ width: 80, height: 80, mb: 2, bgcolor: theme.palette.primary.main }}
                            >
                              {employee.name.charAt(0)}
                            </Avatar>
                            <Typography variant="h6" align="center" gutterBottom sx={{ color: theme.palette.text.primary }}>
                              {employee.name}
                            </Typography>
                            <Typography variant="body2" align="center" gutterBottom sx={{ color: theme.palette.text.secondary }}>
                              {employee.position}
                            </Typography>
                            <Chip
                              label={status.label}
                              color={status.color}
                              size="small"
                              sx={{ mt: 1 }}
                            />
                          </Box>
                          <Divider sx={{ my: 2 }} />
                          <Stack spacing={1.5}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <EmailIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                              <Typography variant="body2" noWrap sx={{ color: theme.palette.text.primary }}>
                                {employee.email}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <PhoneIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                              <Typography variant="body2" sx={{ color: theme.palette.text.primary }}>
                                {employee.phone}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <WorkIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                              <Typography variant="body2" sx={{ color: theme.palette.text.primary }}>
                                {employee.department}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LocationIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                              <Typography variant="body2" sx={{ color: theme.palette.text.primary }}>
                                {employee.location}
                              </Typography>
                            </Box>
                          </Stack>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                );
              })}
          </Grid>
        )}
      </TabPanel>

      {/* Other tabs (similar content but filtered) */}
      <TabPanel value={tabValue} index={1}>
        <Typography sx={{ color: theme.palette.text.primary }}>Active employees content will appear here...</Typography>
      </TabPanel>
      <TabPanel value={tabValue} index={2}>
        <Typography sx={{ color: theme.palette.text.primary }}>Onboarding employees content will appear here...</Typography>
      </TabPanel>
      <TabPanel value={tabValue} index={3}>
        <Typography sx={{ color: theme.palette.text.primary }}>Probation employees content will appear here...</Typography>
      </TabPanel>
      <TabPanel value={tabValue} index={4}>
        <Typography sx={{ color: theme.palette.text.primary }}>Inactive employees content will appear here...</Typography>
      </TabPanel>

      {/* Employee Actions Menu */}
      <Menu
        anchorEl={employeeMenuAnchor}
        open={Boolean(employeeMenuAnchor)}
        onClose={handleEmployeeMenuClose}
        PaperProps={{
          sx: {
            bgcolor: theme.palette.background.paper,
            boxShadow: theme.shadows[3],
          },
        }}
      >
        <MenuItem onClick={handleViewEmployee}>
          <ListItemIcon>
            <ViewIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
          </ListItemIcon>
          <ListItemText sx={{ color: theme.palette.text.primary }}>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleEditEmployee}>
          <ListItemIcon>
            <EditIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
          </ListItemIcon>
          <ListItemText sx={{ color: theme.palette.text.primary }}>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteEmployee}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText sx={{ color: theme.palette.error.main }}>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Advanced Filters Drawer */}
      <Drawer
        anchor="right"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: theme.palette.background.paper,
          },
        }}
      >
        <Box sx={{ width: 400, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ color: theme.palette.text.primary }}>Advanced Filters</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Stack spacing={3}>
            <Typography variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
              Salary Range
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="Min Salary"
                  value={advancedFilters.minSalary}
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, minSalary: e.target.value })}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Max Salary"
                  value={advancedFilters.maxSalary}
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, maxSalary: e.target.value })}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              </Grid>
            </Grid>

            <Divider sx={{ borderColor: theme.palette.divider }} />

            <Typography variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
              Join Date Range
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="From"
                  type="date"
                  value={advancedFilters.joinDateFrom}
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateFrom: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="To"
                  type="date"
                  value={advancedFilters.joinDateTo}
                  onChange={(e) => setAdvancedFilters({ ...advancedFilters, joinDateTo: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              </Grid>
            </Grid>

            <Divider sx={{ borderColor: theme.palette.divider }} />

            <Typography variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
              Skills
            </Typography>
            <Autocomplete
              multiple
              options={['React', 'Node.js', 'Python', 'TypeScript', 'UI Design', 'Leadership']}
              value={advancedFilters.skills}
              onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, skills: newValue })}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  placeholder="Select skills" 
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              )}
              size="small"
            />

            <Divider sx={{ borderColor: theme.palette.divider }} />

            <Typography variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
              Managers
            </Typography>
            <Autocomplete
              multiple
              options={['Sarah Johnson', 'Michael Chen', 'Emily Brown', 'David Wilson']}
              value={advancedFilters.managers}
              onChange={(e, newValue) => setAdvancedFilters({ ...advancedFilters, managers: newValue })}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  placeholder="Select managers" 
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                    '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  }}
                />
              )}
              size="small"
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => {
                  setAdvancedFilters({
                    minSalary: '',
                    maxSalary: '',
                    joinDateFrom: '',
                    joinDateTo: '',
                    skills: [],
                    managers: [],
                  });
                }}
                sx={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                  '&:hover': {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  },
                }}
              >
                Reset
              </Button>
              <Button
                fullWidth
                variant="contained"
                onClick={() => setFilterDrawerOpen(false)}
              >
                Apply Filters
              </Button>
            </Box>
          </Stack>
        </Box>
      </Drawer>

      {/* Add/Edit Employee Dialog */}
      <Dialog
        open={addEmployeeDialog}
        onClose={() => setAddEmployeeDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: theme.palette.background.paper,
          },
        }}
      >
        <DialogTitle sx={{ color: theme.palette.text.primary }}>
          {selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: theme.palette.divider }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                defaultValue={selectedEmployee?.name}
                fullWidth
                required
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                type="email"
                defaultValue={selectedEmployee?.email}
                fullWidth
                required
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone"
                defaultValue={selectedEmployee?.phone}
                fullWidth
                required
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel sx={{ color: theme.palette.text.secondary }}>Department</InputLabel>
                <Select
                  defaultValue={selectedEmployee?.department || ''}
                  label="Department"
                  sx={{ color: theme.palette.text.primary }}
                >
                  {departments.filter(d => d !== 'All Departments').map((dept) => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Position"
                defaultValue={selectedEmployee?.position}
                fullWidth
                required
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel sx={{ color: theme.palette.text.secondary }}>Location</InputLabel>
                <Select
                  defaultValue={selectedEmployee?.location || ''}
                  label="Location"
                  sx={{ color: theme.palette.text.primary }}
                >
                  {locations.filter(l => l !== 'All Locations').map((loc) => (
                    <MenuItem key={loc} value={loc}>{loc}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Join Date"
                type="date"
                defaultValue={selectedEmployee?.joinDate || ''}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Salary"
                defaultValue={selectedEmployee?.salary || ''}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                fullWidth
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel sx={{ color: theme.palette.text.secondary }}>Status</InputLabel>
                <Select
                  defaultValue={selectedEmployee?.status || 'active'}
                  label="Status"
                  sx={{ color: theme.palette.text.primary }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="onboarding">Onboarding</MenuItem>
                  <MenuItem value="probation">Probation</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: theme.palette.text.secondary }}>Manager</InputLabel>
                <Select
                  defaultValue={selectedEmployee?.manager || ''}
                  label="Manager"
                  sx={{ color: theme.palette.text.primary }}
                >
                  <MenuItem value="Sarah Johnson">Sarah Johnson</MenuItem>
                  <MenuItem value="Michael Chen">Michael Chen</MenuItem>
                  <MenuItem value="Emily Brown">Emily Brown</MenuItem>
                  <MenuItem value="David Wilson">David Wilson</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Skills"
                placeholder="React, Node.js, TypeScript"
                defaultValue={selectedEmployee?.skills?.join(', ')}
                fullWidth
                helperText="Separate skills with commas"
                sx={{
                  '& .MuiInputLabel-root': { color: theme.palette.text.secondary },
                  '& .MuiOutlinedInput-root': { color: theme.palette.text.primary },
                  '& .MuiFormHelperText-root': { color: theme.palette.text.secondary },
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddEmployeeDialog(false)} sx={{ color: theme.palette.text.secondary }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setAddEmployeeDialog(false);
              setSnackbar({
                open: true,
                message: selectedEmployee ? 'Employee updated successfully' : 'Employee added successfully',
                severity: 'success',
              });
            }}
          >
            {selectedEmployee ? 'Update' : 'Add'} Employee
          </Button>
        </DialogActions>
      </Dialog>

      {/* Import Dialog */}
      <Dialog
        open={importDialog}
        onClose={() => setImportDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: theme.palette.background.paper,
          },
        }}
      >
        <DialogTitle sx={{ color: theme.palette.text.primary }}>
          Import Employees
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: theme.palette.divider }}>
          <Stack spacing={3}>
            {!importFile ? (
              <>
                <Box
                  sx={{
                    border: `2px dashed ${theme.palette.divider}`,
                    borderRadius: 2,
                    p: 4,
                    textAlign: 'center',
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                  }}
                >
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    id="import-file"
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                  <label htmlFor="import-file">
                    <IconButton
                      component="span"
                      sx={{ width: 80, height: 80, mb: 2 }}
                    >
                      <FileUploadIcon sx={{ fontSize: 40, color: theme.palette.text.secondary }} />
                    </IconButton>
                  </label>
                  <Typography variant="h6" gutterBottom sx={{ color: theme.palette.text.primary }}>
                    Click to upload or drag and drop
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }} gutterBottom>
                    CSV, Excel files (XLSX, XLS)
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={downloadTemplate}
                    sx={{ mt: 2 }}
                  >
                    Download Template
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Chip icon={<DescriptionIcon />} label="CSV" variant="outlined" />
                  <Chip icon={<FolderZipIcon />} label="XLSX" variant="outlined" />
                  <Chip icon={<FolderZipIcon />} label="XLS" variant="outlined" />
                </Box>
              </>
            ) : (
              <>
                {importing ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="h6" gutterBottom sx={{ color: theme.palette.text.primary }}>
                      Importing Employees...
                    </Typography>
                    <Box sx={{ width: '100%', mt: 2 }}>
                      <LinearProgress variant="determinate" value={importProgress} />
                    </Box>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
                      {importProgress}% complete
                    </Typography>
                  </Box>
                ) : importSuccess ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CheckCircleIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: theme.palette.text.primary }}>
                      Import Successful!
                    </Typography>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                      Employees have been imported successfully
                    </Typography>
                  </Box>
                ) : (
                  <>
                    <Alert severity="info" sx={{ bgcolor: alpha(theme.palette.info.main, 0.1) }}>
                      File: {importFile.name} ({(importFile.size / 1024).toFixed(2)} KB)
                    </Alert>
                    
                    {importPreview.length > 0 && (
                      <Box>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: theme.palette.text.primary }}>
                          Preview (First 5 rows):
                        </Typography>
                        <Paper variant="outlined" sx={{ p: 2, maxHeight: 200, overflow: 'auto', bgcolor: theme.palette.background.default }}>
                          <pre style={{ margin: 0, fontSize: 12, color: theme.palette.text.primary }}>
                            {JSON.stringify(importPreview, null, 2)}
                          </pre>
                        </Paper>
                      </Box>
                    )}

                    <FormControl fullWidth>
                      <InputLabel sx={{ color: theme.palette.text.secondary }}>Import Options</InputLabel>
                      <Select defaultValue="add" sx={{ color: theme.palette.text.primary }}>
                        <MenuItem value="add">Add new employees only</MenuItem>
                        <MenuItem value="update">Update existing employees</MenuItem>
                        <MenuItem value="replace">Replace all employees</MenuItem>
                      </Select>
                    </FormControl>

                    <FormGroup>
                      <FormControlLabel
                        control={<Checkbox defaultChecked />}
                        label="Skip rows with errors"
                        sx={{ color: theme.palette.text.primary }}
                      />
                      <FormControlLabel
                        control={<Checkbox />}
                        label="Send welcome emails to new employees"
                        sx={{ color: theme.palette.text.primary }}
                      />
                    </FormGroup>
                  </>
                )}
              </>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setImportDialog(false)} sx={{ color: theme.palette.text.secondary }}>
            Cancel
          </Button>
          {importFile && !importing && !importSuccess && (
            <Button
              variant="contained"
              onClick={handleImport}
              startIcon={<ImportUpIcon />}
            >
              Start Import
            </Button>
          )}
          {importSuccess && (
            <Button
              variant="contained"
              onClick={() => {
                setImportDialog(false);
                setImportFile(null);
                setImportSuccess(false);
              }}
            >
              Done
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity as 'success' | 'error' | 'info' | 'warning'}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}