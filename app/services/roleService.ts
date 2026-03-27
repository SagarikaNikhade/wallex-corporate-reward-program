import { Role, Employee, ApiResponse, CreateRoleDTO, AssignRoleDTO } from '../types/role.types';

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

class RoleService {
  private getHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    return data;
  }

  // Get all roles
  async getRoles(): Promise<Role[]> {
    const response = await fetch(`${API_URL}/roles`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    
    const data = await this.handleResponse<ApiResponse<Role[]>>(response);
    return data.data || [];
  }

  // Get single role by ID
  async getRoleById(id: string): Promise<Role> {
    const response = await fetch(`${API_URL}/roles/${id}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    
    const data = await this.handleResponse<ApiResponse<Role>>(response);
    return data.data!;
  }

  // Create new role
  async createRole(roleData: CreateRoleDTO): Promise<Role> {
    const response = await fetch(`${API_URL}/roles`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(roleData),
    });
    
    const data = await this.handleResponse<ApiResponse<Role>>(response);
    return data.data!;
  }

  // Update role
  async updateRole(id: string, roleData: Partial<CreateRoleDTO>): Promise<Role> {
    const response = await fetch(`${API_URL}/roles/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(roleData),
    });
    
    const data = await this.handleResponse<ApiResponse<Role>>(response);
    return data.data!;
  }

  // Delete role
  async deleteRole(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/roles/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    
    await this.handleResponse(response);
  }

  // Assign role to employee
  async assignRole(data: AssignRoleDTO): Promise<void> {
    const response = await fetch(`${API_URL}/roles/assign`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    
    await this.handleResponse(response);
  }

  // Get all employees (for assignment)
  async getEmployees(): Promise<Employee[]> {
    const response = await fetch(`${API_URL}/employee/list`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    
    const data = await this.handleResponse<ApiResponse<Employee[]>>(response);
    return data.data || [];
  }
}

export const roleService = new RoleService();