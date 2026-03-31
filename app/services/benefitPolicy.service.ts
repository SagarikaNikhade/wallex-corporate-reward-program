import { BenefitDisbursement, BenefitPolicy, CreatePolicyDTO } from "../types/benefitPolicy.types";


const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL;

class BenefitPolicyService {
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`,
    };
  }

  // ─── Policy CRUD ──────────────────────────────────────────────

  // Get all policies
  async getPolicies(filters?: {
    status?: string;
    type?: string;
    search?: string;
  }): Promise<{ success: boolean; data: BenefitPolicy[]; count: number }> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.search) params.append('search', filters.search);

    const response = await fetch(`${API_BASE}/benefits?${params.toString()}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // Get policy by ID
  async getPolicyById(id: string): Promise<{ success: boolean; data: BenefitPolicy }> {
    const response = await fetch(`${API_BASE}/benefits/${id}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // Create policy
  async createPolicy(data: CreatePolicyDTO): Promise<{ success: boolean; data: BenefitPolicy }> {
    const response = await fetch(`${API_BASE}/benefits`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return response.json();
  }

  // Update policy
  async updatePolicy(id: string, data: Partial<CreatePolicyDTO>): Promise<{ success: boolean; data: BenefitPolicy }> {
    const response = await fetch(`${API_BASE}/benefits/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return response.json();
  }

  // Delete policy
  async deletePolicy(id: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE}/benefits/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // ─── Disbursement ─────────────────────────────────────────────

  // Disburse benefit to employees
  async disburseBenefit(policyId: string, employeeIds: string[], notes?: string): Promise<{ success: boolean; data: any }> {
    const response = await fetch(`${API_BASE}/benefits/disburse`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ policyId, employeeIds, notes }),
    });
    return response.json();
  }

  // Get disbursements for a policy
  async getDisbursements(policyId: string, page?: number, limit?: number): Promise<{ success: boolean; data: BenefitDisbursement[]; pagination: any }> {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (limit) params.append('limit', limit.toString());

    const response = await fetch(`${API_BASE}/benefits/${policyId}/disbursements?${params.toString()}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // ─── Stats ─────────────────────────────────────────────────────

  // Get policy stats
  async getStats(): Promise<{ success: boolean; data: any }> {
    const response = await fetch(`${API_BASE}/benefits/stats`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return response.json();
  }
}

export const benefitPolicyService = new BenefitPolicyService();