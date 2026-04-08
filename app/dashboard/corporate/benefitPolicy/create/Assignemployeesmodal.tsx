// app/dashboard/corporate/benefitPolicy/components/AssignEmployeesModal.tsx

'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Tab,
  Tabs,
  Chip,
  Avatar,
  Checkbox,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  useTheme,
  alpha,
  IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  Groups as GroupsIcon,
  Business as BusinessIcon,
  Work as WorkIcon,
  Person as PersonIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useEmployees } from '@/app/hooks/useEmployees';
import { useDepartments } from '@/app/hooks/useDepartments';
import { useDesignations } from '@/app/hooks/useDesignations';

interface AssignEmployeesModalProps {
  open: boolean;
  onClose: () => void;
  policy: any;
  onAssign: (data: any) => Promise<void>;
}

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
      id={`assign-tabpanel-${index}`}
      aria-labelledby={`assign-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

export default function AssignEmployeesModal({ open, onClose, policy, onAssign }: AssignEmployeesModalProps) {
  const theme = useTheme();
  const { employees, fetchEmployees, loading: employeesLoading } = useEmployees();
  const { departments, fetchDepartments } = useDepartments();
  const { designations, fetchDesignations } = useDesignations();
  
  const [tabValue, setTabValue] = useState(0);
  const [selectedTab, setSelectedTab] = useState<'all' | 'department' | 'designation' | 'both' | 'specific'>('all');
  
  // Department/Designation filters
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedDesignations, setSelectedDesignations] = useState<string[]>([]);
  
  // Specific employees search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  
  // Preview count
  const [previewCount, setPreviewCount] = useState(0);
  const [previewEmployees, setPreviewEmployees] = useState<any[]>([]);
  
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      fetchEmployees({ limit: 1000 });
      fetchDepartments();
      fetchDesignations();
      // Reset selections
      setSelectedTab('all');
      setTabValue(0);
      setSelectedDepartments([]);
      setSelectedDesignations([]);
      setSelectedEmployees([]);
      setSearchTerm('');
      setError('');
    }
  }, [open]);

  // Calculate preview when selections change
  useEffect(() => {
    calculatePreview();
  }, [selectedTab, selectedDepartments, selectedDesignations, selectedEmployees, employees]);

  const calculatePreview = () => {
    let filtered: any[] = [];
    
    if (selectedTab === 'all') {
      filtered = employees.filter(emp => emp.status === 'active' && emp.isVerified);
    } 
    else if (selectedTab === 'department') {
      if (selectedDepartments.length > 0) {
        filtered = employees.filter(emp => 
          emp.status === 'active' && 
          emp.isVerified && 
          selectedDepartments.includes(emp.department)
        );
      }
    } 
    else if (selectedTab === 'designation') {
      if (selectedDesignations.length > 0) {
        filtered = employees.filter(emp => 
          emp.status === 'active' && 
          emp.isVerified && 
          selectedDesignations.includes(emp.designation)
        );
      }
    } 
    else if (selectedTab === 'both') {
      if (selectedDepartments.length > 0 && selectedDesignations.length > 0) {
        filtered = employees.filter(emp => 
          emp.status === 'active' && 
          emp.isVerified && 
          selectedDepartments.includes(emp.department) &&
          selectedDesignations.includes(emp.designation)
        );
      }
    } 
    else if (selectedTab === 'specific') {
      if (selectedEmployees.length > 0) {
        filtered = employees.filter(emp => selectedEmployees.includes(emp._id));
      }
    }
    
    setPreviewCount(filtered.length);
    setPreviewEmployees(filtered.slice(0, 10));
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    const tabs = ['all', 'department', 'designation', 'both', 'specific'];
    setSelectedTab(tabs[newValue] as any);
  };

  const handleSpecificEmployeeToggle = (employeeId: string) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId) 
        : [...prev, employeeId]
    );
  };

  const handleSelectAll = () => {
    const allEmployeeIds = employees
      .filter(emp => emp.status === 'active' && emp.isVerified)
      .map(emp => emp._id);
    setSelectedEmployees(allEmployeeIds);
  };

  const handleClearAll = () => {
    setSelectedEmployees([]);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    
    try {
      let assignmentData: any = {
        assignmentType: selectedTab,
      };
      
      if (selectedTab === 'department') {
        assignmentData.assignmentFilters = { departments: selectedDepartments };
      } 
      else if (selectedTab === 'designation') {
        assignmentData.assignmentFilters = { designations: selectedDesignations };
      } 
      else if (selectedTab === 'both') {
        assignmentData.assignmentFilters = { 
          departments: selectedDepartments, 
          designations: selectedDesignations 
        };
      } 
      else if (selectedTab === 'specific') {
        assignmentData.employeeIds = selectedEmployees;
      }
      
      await onAssign(policy._id, assignmentData);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredSpecificEmployees = employees.filter(emp => {
    const search = searchTerm.toLowerCase();
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    return fullName.includes(search) || 
           emp.email?.toLowerCase().includes(search) ||
           emp.employeeId?.toLowerCase().includes(search);
  });

  const getEmployeeFullName = (emp: any) => `${emp.firstName} ${emp.lastName}`;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="600">
            Assign Employees - {policy?.name}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Select employees who will receive this benefit
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab icon={<GroupsIcon />} iconPosition="start" label="All" />
          <Tab icon={<BusinessIcon />} iconPosition="start" label="Department" />
          <Tab icon={<WorkIcon />} iconPosition="start" label="Designation" />
          <Tab icon={<BusinessIcon />} iconPosition="start" label="Both" />
          <Tab icon={<PersonIcon />} iconPosition="start" label="Specific" />
        </Tabs>

        {/* All Tab */}
        <TabPanel value={tabValue} index={0}>
          <Alert severity="info" sx={{ mb: 2 }}>
            All active and verified employees will receive this benefit.
          </Alert>
          <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
            <Typography variant="body2">
              Total eligible employees: <strong>{employees.filter(e => e.status === 'active' && e.isVerified).length}</strong>
            </Typography>
          </Paper>
        </TabPanel>

        {/* Department Tab */}
        <TabPanel value={tabValue} index={1}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Departments</InputLabel>
            <Select
              multiple
              value={selectedDepartments}
              onChange={(e) => setSelectedDepartments(typeof e.target.value === 'string' ? [] : e.target.value)}
              input={<OutlinedInput label="Select Departments" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {departments.map((dept: any) => (
                <MenuItem key={dept._id} value={dept.name}>
                  <Checkbox checked={selectedDepartments.includes(dept.name)} />
                  {dept.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </TabPanel>

        {/* Designation Tab */}
        <TabPanel value={tabValue} index={2}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Designations</InputLabel>
            <Select
              multiple
              value={selectedDesignations}
              onChange={(e) => setSelectedDesignations(typeof e.target.value === 'string' ? [] : e.target.value)}
              input={<OutlinedInput label="Select Designations" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {designations.map((desig: any) => (
                <MenuItem key={desig._id} value={desig.name}>
                  <Checkbox checked={selectedDesignations.includes(desig.name)} />
                  {desig.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </TabPanel>

        {/* Both Tab */}
        <TabPanel value={tabValue} index={3}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Departments</InputLabel>
            <Select
              multiple
              value={selectedDepartments}
              onChange={(e) => setSelectedDepartments(typeof e.target.value === 'string' ? [] : e.target.value)}
              input={<OutlinedInput label="Select Departments" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {departments.map((dept: any) => (
                <MenuItem key={dept._id} value={dept.name}>
                  <Checkbox checked={selectedDepartments.includes(dept.name)} />
                  {dept.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Designations</InputLabel>
            <Select
              multiple
              value={selectedDesignations}
              onChange={(e) => setSelectedDesignations(typeof e.target.value === 'string' ? [] : e.target.value)}
              input={<OutlinedInput label="Select Designations" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {designations.map((desig: any) => (
                <MenuItem key={desig._id} value={desig.name}>
                  <Checkbox checked={selectedDesignations.includes(desig.name)} />
                  {desig.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </TabPanel>

        {/* Specific Tab */}
        <TabPanel value={tabValue} index={4}>
          <TextField
            fullWidth
            placeholder="Search employees by name, email, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
            }}
          />
          
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Button size="small" variant="outlined" onClick={handleSelectAll}>Select All</Button>
            <Button size="small" variant="outlined" color="error" onClick={handleClearAll}>Clear All</Button>
          </Box>
          
          <Paper variant="outlined" sx={{ maxHeight: 300, overflow: 'auto' }}>
            {filteredSpecificEmployees.map((emp) => (
              <Box
                key={emp._id}
                onClick={() => handleSpecificEmployeeToggle(emp._id)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 1.5,
                  cursor: 'pointer',
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  bgcolor: selectedEmployees.includes(emp._id) ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
                }}
              >
                <Checkbox checked={selectedEmployees.includes(emp._id)} />
                <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                  {getEmployeeFullName(emp).charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" fontWeight={500}>{getEmployeeFullName(emp)}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {emp.email} • {emp.department} • {emp.designation}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Paper>
        </TabPanel>

        {/* Preview Section */}
        <Box sx={{ mt: 3, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Preview: {previewCount} employee(s) will receive this benefit
          </Typography>
          {previewEmployees.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
              {previewEmployees.map((emp) => (
                <Chip
                  key={emp._id}
                  avatar={<Avatar>{getEmployeeFullName(emp).charAt(0)}</Avatar>}
                  label={getEmployeeFullName(emp)}
                  size="small"
                />
              ))}
              {previewCount > 10 && (
                <Chip label={`+${previewCount - 10} more`} size="small" variant="outlined" />
              )}
            </Box>
          )}
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="outlined">Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={submitting || previewCount === 0}
          startIcon={submitting ? <CircularProgress size={20} /> : <CheckCircleIcon />}
        >
          {submitting ? 'Assigning...' : `Assign to ${previewCount} Employee(s)`}
        </Button>
      </DialogActions>
    </Dialog>
  );
}