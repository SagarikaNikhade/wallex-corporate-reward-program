export interface Permission {
  module: string;
  actions: string[];
}

export interface Role {
  _id?: string;
  name: string;
  description: string;
  permissions: Permission[];
  isDefault?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
  department?: string;
  companyCode?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
}

export interface CreateRoleDTO {
  name: string;
  description?: string;
  permissions: Permission[];
}

export interface AssignRoleDTO {
  employeeId: string;
  roleName: string;
}