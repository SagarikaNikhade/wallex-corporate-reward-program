'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Button, TextField, InputAdornment, Chip,
  Paper, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, FormControl, InputLabel, Select,
  MenuItem, Alert, Snackbar, Tabs, Tab, Tooltip, Avatar,
  CircularProgress, Skeleton, Menu, ListItemIcon, ListItemText,
  useTheme, alpha,
} from '@mui/material';
import {
  Search, Add, Edit, Delete, MoreVert, Business,
  Badge as BadgeIcon, Refresh, Close, FilterList,
  CheckCircle, Cancel, Groups, AccountTree,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';

// ─── Types ────────────────────────────────────────────────────────

interface Department {
  _id: string;
  name: string;
  description?: string;
  headOfDepartment?: string;
  employeeCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface Designation {
  _id: string;
  name: string;
  description?: string;
  department?: string;
  level?: 'junior' | 'mid' | 'senior' | 'lead' | 'manager' | 'director' | 'c-level';
  status: 'active' | 'inactive';
  createdAt: string;
}

// ─── Constants ────────────────────────────────────────────────────

const LEVELS = ['junior', 'mid', 'senior', 'lead', 'manager', 'director', 'c-level'];

const LEVEL_COLORS: Record<string, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  junior: 'info',
  mid: 'primary',
  senior: 'success',
  lead: 'warning',
  manager: 'secondary',
  director: 'error',
  'c-level': 'error',
};

// ─── Skeleton Row ─────────────────────────────────────────────────

const SkeletonRow = ({ cols }: { cols: number }) => (
  <TableRow>
    {Array.from({ length: cols }).map((_, i) => (
      <TableCell key={i}><Skeleton variant="text" /></TableCell>
    ))}
  </TableRow>
);

// ─── Main Component ───────────────────────────────────────────────

export default function OrgPage() {
  const theme = useTheme();
  const router = useRouter();

  // Tab
  const [tab, setTab] = useState(0);

  // Departments state
  const [departments, setDepartments] = useState<Department[]>([]);
  const [deptLoading, setDeptLoading] = useState(true);
  const [deptSearch, setDeptSearch] = useState('');
  const [deptStatusFilter, setDeptStatusFilter] = useState('all');
  const [deptPage, setDeptPage] = useState(0);
  const [deptRowsPerPage, setDeptRowsPerPage] = useState(10);

  // Designations state
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [desigLoading, setDesigLoading] = useState(true);
  const [desigSearch, setDesigSearch] = useState('');
  const [desigDeptFilter, setDesigDeptFilter] = useState('all');
  const [desigLevelFilter, setDesigLevelFilter] = useState('all');
  const [desigPage, setDesigPage] = useState(0);
  const [desigRowsPerPage, setDesigRowsPerPage] = useState(10);

  // Dialog state
  const [deptDialog, setDeptDialog] = useState(false);
  const [desigDialog, setDesigDialog] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [editingDesig, setEditingDesig] = useState<Designation | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; type: 'dept' | 'desig'; item: any } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [deptForm, setDeptForm] = useState({ name: '', description: '', headOfDepartment: '' });
  const [desigForm, setDesigForm] = useState({ name: '', description: '', department: '', level: '' });

  // Menu
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuItem, setMenuItem] = useState<any>(null);
  const [menuType, setMenuType] = useState<'dept' | 'desig'>('dept');

  // Snackbar
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const showSnackbar = (message: string, severity: 'success' | 'error') =>
    setSnackbar({ open: true, message, severity });

  const getToken = () => {
    const token = localStorage.getItem('token');
    if (!token) { router.push('/login'); return null; }
    return token;
  };

  // ─── Fetch Departments ──────────────────────────────────────────

  const fetchDepartments = useCallback(async () => {
    setDeptLoading(true);
    try {
      const token = getToken();
      if (!token) return;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/departments/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 401) { router.push('/login'); return; }
      const result = await response.json();
      if (result.success) setDepartments(result.data);
      else showSnackbar(result.message || 'Failed to fetch departments', 'error');
    } catch {
      showSnackbar('Network error. Please try again.', 'error');
    } finally {
      setDeptLoading(false);
    }
  }, []);

  // ─── Fetch Designations ─────────────────────────────────────────

  const fetchDesignations = useCallback(async () => {
    setDesigLoading(true);
    try {
      const token = getToken();
      if (!token) return;

      const params = new URLSearchParams();
      if (desigDeptFilter !== 'all') params.append('department', desigDeptFilter);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/designations?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 401) { router.push('/login'); return; }
      const result = await response.json();
      if (result.success) setDesignations(result.data);
      else showSnackbar(result.message || 'Failed to fetch designations', 'error');
    } catch {
      showSnackbar('Network error. Please try again.', 'error');
    } finally {
      setDesigLoading(false);
    }
  }, [desigDeptFilter]);

  useEffect(() => { fetchDepartments(); }, [fetchDepartments]);
  useEffect(() => { fetchDesignations(); }, [fetchDesignations]);

  // ─── Filtered Data ──────────────────────────────────────────────

  const filteredDepts = departments.filter(d => {
    const matchSearch = deptSearch
      ? d.name.toLowerCase().includes(deptSearch.toLowerCase()) ||
        d.headOfDepartment?.toLowerCase().includes(deptSearch.toLowerCase())
      : true;
    const matchStatus = deptStatusFilter !== 'all' ? d.status === deptStatusFilter : true;
    return matchSearch && matchStatus;
  });

  const filteredDesigs = designations.filter(d => {
    const matchSearch = desigSearch
      ? d.name.toLowerCase().includes(desigSearch.toLowerCase()) ||
        d.department?.toLowerCase().includes(desigSearch.toLowerCase())
      : true;
    const matchLevel = desigLevelFilter !== 'all' ? d.level === desigLevelFilter : true;
    return matchSearch && matchLevel;
  });

  // ─── Department CRUD ────────────────────────────────────────────

  const handleSaveDept = async () => {
    if (!deptForm.name.trim()) return;
    setSubmitting(true);
    try {
      const token = getToken();
      if (!token) return;

      const isEdit = !!editingDept;
      const url = isEdit
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/departments/${editingDept._id}`
        : `${process.env.NEXT_PUBLIC_SERVER_URL}/departments/`;

      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(deptForm),
      });

      const result = await response.json();
      if (result.success) {
        showSnackbar(`Department ${isEdit ? 'updated' : 'created'} successfully`, 'success');
        setDeptDialog(false);
        setDeptForm({ name: '', description: '', headOfDepartment: '' });
        setEditingDept(null);
        fetchDepartments();
      } else {
        showSnackbar(result.message || 'Operation failed', 'error');
      }
    } catch {
      showSnackbar('Network error', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteDept = async (id: string) => {
    try {
      const token = getToken();
      if (!token) return;
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/departments/${id}`,
        { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
      );
      const result = await response.json();
      if (result.success) {
        showSnackbar('Department deleted successfully', 'success');
        fetchDepartments();
      } else showSnackbar(result.message || 'Delete failed', 'error');
    } catch {
      showSnackbar('Network error', 'error');
    } finally {
      setDeleteDialog(null);
    }
  };

  // ─── Designation CRUD ───────────────────────────────────────────

  const handleSaveDesig = async () => {
    if (!desigForm.name.trim()) return;
    setSubmitting(true);
    try {
      const token = getToken();
      if (!token) return;

      const isEdit = !!editingDesig;
      const url = isEdit
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/designations/${editingDesig._id}`
        : `${process.env.NEXT_PUBLIC_SERVER_URL}/designations/`;

      const payload = {
        ...desigForm,
        department: desigForm.department || undefined,
        level: desigForm.level || undefined,
      };

      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        showSnackbar(`Designation ${isEdit ? 'updated' : 'created'} successfully`, 'success');
        setDesigDialog(false);
        setDesigForm({ name: '', description: '', department: '', level: '' });
        setEditingDesig(null);
        fetchDesignations();
      } else showSnackbar(result.message || 'Operation failed', 'error');
    } catch {
      showSnackbar('Network error', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteDesig = async (id: string) => {
    try {
      const token = getToken();
      if (!token) return;
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/designations/${id}`,
        { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
      );
      const result = await response.json();
      if (result.success) {
        showSnackbar('Designation deleted successfully', 'success');
        fetchDesignations();
      } else showSnackbar(result.message || 'Delete failed', 'error');
    } catch {
      showSnackbar('Network error', 'error');
    } finally {
      setDeleteDialog(null);
    }
  };

  // ─── Menu Handlers ──────────────────────────────────────────────

  const openMenu = (e: React.MouseEvent<HTMLElement>, item: any, type: 'dept' | 'desig') => {
    setMenuAnchor(e.currentTarget);
    setMenuItem(item);
    setMenuType(type);
  };

  const handleMenuEdit = () => {
    if (menuType === 'dept') {
      setEditingDept(menuItem);
      setDeptForm({ name: menuItem.name, description: menuItem.description || '', headOfDepartment: menuItem.headOfDepartment || '' });
      setDeptDialog(true);
    } else {
      setEditingDesig(menuItem);
      setDesigForm({ name: menuItem.name, description: menuItem.description || '', department: menuItem.department || '', level: menuItem.level || '' });
      setDesigDialog(true);
    }
    setMenuAnchor(null);
  };

  const handleMenuDelete = () => {
    setDeleteDialog({ open: true, type: menuType, item: menuItem });
    setMenuAnchor(null);
  };

  // ─── Stat Cards ─────────────────────────────────────────────────

  const StatCard = ({ icon, label, value, color }: any) => (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        flex: 1,
      }}
    >
      <Avatar sx={{ bgcolor: alpha(color, 0.12), width: 48, height: 48 }}>
        {React.cloneElement(icon, { sx: { color } })}
      </Avatar>
      <Box>
        <Typography variant="h5" fontWeight={700}>{value}</Typography>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
      </Box>
    </Paper>
  );

  return (
    <Box sx={{ p: 3 }}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Organisation Structure</Typography>
          <Typography variant="body2" color="text.secondary">
            Manage departments and designations for your company
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => tab === 0 ? setDeptDialog(true) : setDesigDialog(true)}
        >
          Add {tab === 0 ? 'Department' : 'Designation'}
        </Button>
      </Box>

      {/* ── Stat Cards ───────────────────────────────────────────── */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <StatCard
          icon={<AccountTree />}
          label="Total Departments"
          value={departments.filter(d => d.status === 'active').length}
          color={theme.palette.primary.main}
        />
        <StatCard
          icon={<BadgeIcon />}
          label="Total Designations"
          value={designations.filter(d => d.status === 'active').length}
          color={theme.palette.success.main}
        />
        <StatCard
          icon={<Groups />}
          label="Total Employees"
          value={departments.reduce((sum, d) => sum + (d.employeeCount || 0), 0)}
          color={theme.palette.warning.main}
        />
      </Box>

      {/* ── Tabs ─────────────────────────────────────────────────── */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab
            icon={<AccountTree fontSize="small" />}
            iconPosition="start"
            label={`Departments (${departments.filter(d => d.status === 'active').length})`}
          />
          <Tab
            icon={<BadgeIcon fontSize="small" />}
            iconPosition="start"
            label={`Designations (${designations.filter(d => d.status === 'active').length})`}
          />
        </Tabs>
      </Box>

      {/* ── DEPARTMENTS TAB ──────────────────────────────────────── */}
      {tab === 0 && (
        <Box>
          {/* Filters */}
          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search departments..."
              value={deptSearch}
              onChange={e => setDeptSearch(e.target.value)}
              size="small"
              sx={{ flex: 1, minWidth: 250 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>,
                endAdornment: deptSearch && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setDeptSearch('')}><Close fontSize="small" /></IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Status</InputLabel>
              <Select value={deptStatusFilter} label="Status" onChange={e => setDeptStatusFilter(e.target.value)}>
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
            <Tooltip title="Refresh">
              <IconButton onClick={fetchDepartments} disabled={deptLoading}>
                {deptLoading ? <CircularProgress size={20} /> : <Refresh />}
              </IconButton>
            </Tooltip>
          </Box>

          {/* Table */}
          <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
            <Table>
              <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Department Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Head of Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Employees</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Created</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {deptLoading
                  ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={7} />)
                  : filteredDepts.length === 0
                    ? (
                      <TableRow>
                        <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                          <AccountTree sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                          <Typography color="text.secondary">No departments found</Typography>
                          <Button sx={{ mt: 1 }} onClick={() => setDeptDialog(true)} startIcon={<Add />}>
                            Add Department
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                    : filteredDepts
                      .slice(deptPage * deptRowsPerPage, deptPage * deptRowsPerPage + deptRowsPerPage)
                      .map(dept => (
                        <TableRow key={dept._id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.12), width: 36, height: 36 }}>
                                <Business sx={{ fontSize: 18, color: theme.palette.primary.main }} />
                              </Avatar>
                              <Typography fontWeight={500}>{dept.name}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{dept.headOfDepartment || '—'}</TableCell>
                          <TableCell>
                            <Chip label={dept.employeeCount || 0} size="small" variant="outlined" />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 200 }}>
                              {dept.description || '—'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={dept.status === 'active' ? <CheckCircle sx={{ fontSize: '14px !important' }} /> : <Cancel sx={{ fontSize: '14px !important' }} />}
                              label={dept.status}
                              color={dept.status === 'active' ? 'success' : 'error'}
                              size="small"
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(dept.createdAt).toLocaleDateString()}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <IconButton size="small" onClick={e => openMenu(e, dept, 'dept')}>
                              <MoreVert fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredDepts.length}
              rowsPerPage={deptRowsPerPage}
              page={deptPage}
              onPageChange={(_, p) => setDeptPage(p)}
              onRowsPerPageChange={e => { setDeptRowsPerPage(parseInt(e.target.value)); setDeptPage(0); }}
            />
          </TableContainer>
        </Box>
      )}

      {/* ── DESIGNATIONS TAB ─────────────────────────────────────── */}
      {tab === 1 && (
        <Box>
          {/* Filters */}
          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search designations..."
              value={desigSearch}
              onChange={e => setDesigSearch(e.target.value)}
              size="small"
              sx={{ flex: 1, minWidth: 250 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>,
                endAdornment: desigSearch && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setDesigSearch('')}><Close fontSize="small" /></IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Department</InputLabel>
              <Select value={desigDeptFilter} label="Department" onChange={e => setDesigDeptFilter(e.target.value)}>
                <MenuItem value="all">All Departments</MenuItem>
                {departments.filter(d => d.status === 'active').map(d => (
                  <MenuItem key={d._id} value={d.name}>{d.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Level</InputLabel>
              <Select value={desigLevelFilter} label="Level" onChange={e => setDesigLevelFilter(e.target.value)}>
                <MenuItem value="all">All Levels</MenuItem>
                {LEVELS.map(l => <MenuItem key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</MenuItem>)}
              </Select>
            </FormControl>
            <Tooltip title="Refresh">
              <IconButton onClick={fetchDesignations} disabled={desigLoading}>
                {desigLoading ? <CircularProgress size={20} /> : <Refresh />}
              </IconButton>
            </Tooltip>
          </Box>

          {/* Table */}
          <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
            <Table>
              <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Designation</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Level</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Created</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {desigLoading
                  ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={7} />)
                  : filteredDesigs.length === 0
                    ? (
                      <TableRow>
                        <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                          <BadgeIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                          <Typography color="text.secondary">No designations found</Typography>
                          <Button sx={{ mt: 1 }} onClick={() => setDesigDialog(true)} startIcon={<Add />}>
                            Add Designation
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                    : filteredDesigs
                      .slice(desigPage * desigRowsPerPage, desigPage * desigRowsPerPage + desigRowsPerPage)
                      .map(desig => (
                        <TableRow key={desig._id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{ bgcolor: alpha(theme.palette.success.main, 0.12), width: 36, height: 36 }}>
                                <BadgeIcon sx={{ fontSize: 18, color: theme.palette.success.main }} />
                              </Avatar>
                              <Typography fontWeight={500}>{desig.name}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{desig.department || '—'}</TableCell>
                          <TableCell>
                            {desig.level
                              ? <Chip label={desig.level} color={LEVEL_COLORS[desig.level] || 'default'} size="small" />
                              : '—'}
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 200 }}>
                              {desig.description || '—'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={desig.status === 'active' ? <CheckCircle sx={{ fontSize: '14px !important' }} /> : <Cancel sx={{ fontSize: '14px !important' }} />}
                              label={desig.status}
                              color={desig.status === 'active' ? 'success' : 'error'}
                              size="small"
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(desig.createdAt).toLocaleDateString()}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <IconButton size="small" onClick={e => openMenu(e, desig, 'desig')}>
                              <MoreVert fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredDesigs.length}
              rowsPerPage={desigRowsPerPage}
              page={desigPage}
              onPageChange={(_, p) => setDesigPage(p)}
              onRowsPerPageChange={e => { setDesigRowsPerPage(parseInt(e.target.value)); setDesigPage(0); }}
            />
          </TableContainer>
        </Box>
      )}

      {/* ── Context Menu ─────────────────────────────────────────── */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MenuItem onClick={handleMenuEdit}>
          <ListItemIcon><Edit fontSize="small" /></ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuDelete}>
          <ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon>
          <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* ── Department Dialog ─────────────────────────────────────── */}
      <Dialog open={deptDialog} onClose={() => { setDeptDialog(false); setEditingDept(null); setDeptForm({ name: '', description: '', headOfDepartment: '' }); }} maxWidth="sm" fullWidth>
        <DialogTitle>{editingDept ? 'Edit Department' : 'Add Department'}</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <TextField
              label="Department Name *"
              value={deptForm.name}
              onChange={e => setDeptForm(f => ({ ...f, name: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Head of Department"
              value={deptForm.headOfDepartment}
              onChange={e => setDeptForm(f => ({ ...f, headOfDepartment: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Description"
              value={deptForm.description}
              onChange={e => setDeptForm(f => ({ ...f, description: e.target.value }))}
              fullWidth
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDeptDialog(false); setEditingDept(null); }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveDept} disabled={submitting || !deptForm.name.trim()}>
            {submitting ? <CircularProgress size={20} /> : editingDept ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Designation Dialog ─────────────────────────────────────── */}
      <Dialog open={desigDialog} onClose={() => { setDesigDialog(false); setEditingDesig(null); setDesigForm({ name: '', description: '', department: '', level: '' }); }} maxWidth="sm" fullWidth>
        <DialogTitle>{editingDesig ? 'Edit Designation' : 'Add Designation'}</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <TextField
              label="Designation Name *"
              value={desigForm.name}
              onChange={e => setDesigForm(f => ({ ...f, name: e.target.value }))}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Department</InputLabel>
              <Select value={desigForm.department} label="Department" onChange={e => setDesigForm(f => ({ ...f, department: e.target.value }))}>
                <MenuItem value="">None</MenuItem>
                {departments.filter(d => d.status === 'active').map(d => (
                  <MenuItem key={d._id} value={d.name}>{d.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Level</InputLabel>
              <Select value={desigForm.level} label="Level" onChange={e => setDesigForm(f => ({ ...f, level: e.target.value }))}>
                <MenuItem value="">None</MenuItem>
                {LEVELS.map(l => <MenuItem key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField
              label="Description"
              value={desigForm.description}
              onChange={e => setDesigForm(f => ({ ...f, description: e.target.value }))}
              fullWidth
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDesigDialog(false); setEditingDesig(null); }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveDesig} disabled={submitting || !desigForm.name.trim()}>
            {submitting ? <CircularProgress size={20} /> : editingDesig ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Delete Confirm Dialog ─────────────────────────────────── */}
      <Dialog open={!!deleteDialog?.open} onClose={() => setDeleteDialog(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete <strong>{deleteDialog?.item?.name}</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(null)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              if (deleteDialog?.type === 'dept') handleDeleteDept(deleteDialog.item._id);
              else handleDeleteDesig(deleteDialog!.item._id);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Snackbar ─────────────────────────────────────────────── */}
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