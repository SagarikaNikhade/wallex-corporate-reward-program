// app/hooks/useEmployees.ts
import { useState, useCallback } from 'react';

interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  phone: string;
  department: string;
  designation: string;
  position: string;
  status: string;
  employeeId: string;
  joiningDate: string;
  workLocation: string;
  workMode: string;
  currentAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  totalPoints?: number;
  availablePoints?: number;
  redeemedPoints?: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UseEmployeesReturn {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  fetchEmployees: (filters?: EmployeeFilters) => Promise<void>;
  addEmployee: (data: any) => Promise<any>;
  updateEmployee: (id: string, data: any) => Promise<any>;
  deleteEmployee: (id: string) => Promise<void>;
  bulkDeleteEmployees: (ids: string[]) => Promise<void>;
  exportEmployees: (format: 'csv' | 'xlsx', filters?: any) => Promise<Blob>;
  exportSelectedEmployees: (ids: string[], format: 'csv' | 'xlsx') => Promise<Blob>;
  bulkImportEmployees: (file: File, options: ImportOptions) => Promise<any>;
}

interface EmployeeFilters {
  search?: string;
  department?: string;
  status?: string;
  page?: number;
  limit?: number;
}

interface ImportOptions {
  importOption: 'add' | 'update' | 'replace';
  defaultDepartment?: string;
  defaultDesignation?: string;
}

export const useEmployees = (): UseEmployeesReturn => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all employees
  const fetchEmployees = useCallback(async (filters?: EmployeeFilters) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Build query params
      const params = new URLSearchParams();
      if (filters?.search) params.append('search', filters.search);
      if (filters?.department) params.append('department', filters.department);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/list?${params.toString()}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch employees');
      }

      const result = await response.json();
      setEmployees(result.data || []);
      return result.data;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new employee (first step - creates basic profile)
  const addEmployee = useCallback(async (data: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to add employee');
      }

      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update employee
  const updateEmployee = useCallback(async (id: string, data: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update employee');
      }

      // Refresh list
      await fetchEmployees();
      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  // Delete single employee
  const deleteEmployee = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete employee');
      }

      // Refresh list
      await fetchEmployees();
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  // Bulk delete employees
  const bulkDeleteEmployees = useCallback(async (ids: string[]) => {
    if (ids.length === 0) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/bulk-delete`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ employeeIds: ids }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete employees');
      }

      // Refresh list
      await fetchEmployees();
      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  // Export employees
  const exportEmployees = useCallback(async (format: 'csv' | 'xlsx', filters?: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const params = new URLSearchParams();
      params.append('format', format);
      
      if (filters?.department) params.append('department', filters.department);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.search) params.append('search', filters.search);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/export?${params.toString()}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Export failed');
      }

      const blob = await response.blob();
      return blob;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Export selected employees
  const exportSelectedEmployees = useCallback(async (ids: string[], format: 'csv' | 'xlsx') => {
    if (ids.length === 0) {
      throw new Error('No employees selected');
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/export-selected`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ employeeIds: ids, format }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Export failed');
      }

      const blob = await response.blob();
      return blob;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Bulk import employees
  const bulkImportEmployees = useCallback(async (file: File, options: ImportOptions) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Parse file based on extension
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      let employees: any[] = [];

      const readFile = () => {
        return new Promise<string | ArrayBuffer>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string | ArrayBuffer);
          reader.onerror = reject;
          
          if (fileExtension === 'csv') {
            reader.readAsText(file);
          } else {
            reader.readAsArrayBuffer(file);
          }
        });
      };

      const fileData = await readFile();

      if (fileExtension === 'csv') {
        // Parse CSV
        const csvText = fileData as string;
        const lines = csvText.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        employees = lines.slice(1)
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
        // Parse Excel
        const XLSX = await import('xlsx');
        const workbook = XLSX.read(fileData, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        employees = XLSX.utils.sheet_to_json(worksheet);
      }

      if (employees.length === 0) {
        throw new Error('No valid data found in file');
      }

      // Prepare payload
      const payload = {
        employees,
        importOption: options.importOption,
        defaultDepartment: options.defaultDepartment || undefined,
        defaultDesignation: options.defaultDesignation || undefined,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/employee/bulk-upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Import failed');
      }

      // Refresh list
      await fetchEmployees();
      return result;
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    bulkDeleteEmployees,
    exportEmployees,
    exportSelectedEmployees,
    bulkImportEmployees,
  };
};