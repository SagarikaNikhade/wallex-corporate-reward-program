const API_BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  token?: string;
  errors?: string[];
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }

  // Corporate Registration
  async registerCorporate(payload: any): Promise<ApiResponse> {
    return this.request('/corporate/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Corporate Login
  async loginCorporate(email: string, password: string): Promise<ApiResponse> {
    return this.request('/corporate/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Employee Registration
  async registerEmployee(payload: any): Promise<ApiResponse> {
    return this.request('/employee/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Employee Login
  async loginEmployee(email: string, password: string): Promise<ApiResponse> {
    return this.request('/employee/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Verify Email
  async verifyEmail(token: string, type: 'corporate' | 'employee'): Promise<ApiResponse> {
    return this.request(`/auth/verify-email?token=${token}&type=${type}`, {
      method: 'GET',
    });
  }

  // Resend Verification Email
  async resendVerification(email: string, type: 'corporate' | 'employee'): Promise<ApiResponse> {
    return this.request('/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email, type }),
    });
  }

  // Set First Password (Employee)
  async setFirstPassword(email: string, temporaryPassword: string, newPassword: string): Promise<ApiResponse> {
    return this.request('/employee/set-password', {
      method: 'POST',
      body: JSON.stringify({ email, temporaryPassword, newPassword }),
    });
  }

  // Change Password (Authenticated)
  async changePassword(token: string, currentPassword: string, newPassword: string): Promise<ApiResponse> {
    return this.request('/employee/change-password', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }
}

export const api = new ApiService();