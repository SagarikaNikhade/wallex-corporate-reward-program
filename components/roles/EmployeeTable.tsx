import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Box,
  Typography,
  Chip,
  Button,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  People as PeopleIcon,
  Search as SearchIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { Employee, Role } from '@/app/types/role.types';

interface EmployeeTableProps {
  employees: Employee[];
  loading: boolean;
  roles: Role[];
  onAssignRole: (employee: Employee) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  loading,
  roles,
  onAssignRole,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const getRoleColor = (roleName: string) => {
    switch (roleName?.toLowerCase()) {
      case 'super admin':
        return 'error';
      case 'hr manager':
        return 'primary';
      case 'finance manager':
        return 'success';
      case 'team lead':
        return 'warning';
      default:
        return 'default';
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const email = emp.email.toLowerCase();
    const search = searchQuery.toLowerCase();
    return fullName.includes(search) || email.includes(search);
  });

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (employees.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <PeopleIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No Employees Found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add employees to start assigning roles
        </Typography>
      </Box>
    );
  }

  return (
    <Paper sx={{ borderRadius: 2 }}>
      {/* Search Bar */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <TextField
          placeholder="Search employees by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Table */}
      <TableContainer>
        <Table>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Current Role</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp._id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                      {emp.firstName?.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {emp.firstName} {emp.lastName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {emp.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {emp.department || '—'}
                  </Typography>
                </TableCell>
                <TableCell>
                  {emp.role ? (
                    <Chip
                      label={emp.role}
                      size="small"
                      color={getRoleColor(emp.role)}
                      variant="outlined"
                    />
                  ) : (
                    <Typography variant="caption" color="text.disabled">
                      No role assigned
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={() => onAssignRole(emp)}
                  >
                    {emp.role ? 'Change Role' : 'Assign Role'}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* No Results */}
      {filteredEmployees.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography color="text.secondary">
            No employees match your search
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default EmployeeTable;