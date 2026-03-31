// app/types/benefitPolicy.ts
export interface BenefitPolicy {
  _id: string;
  name: string;
  title: string;
  type: string;
  description?: string;
  
  // Reward Configuration
  rewardType: 'points' | 'cash' | 'voucher';
  amount: number;
  voucherId?: string;
  
  // Applicability
  applicableAll: boolean;
  applicableDepartments: string[];
  applicableRoles: string[];
  
  // Schedule & Validity
  scheduleType: 'one_time' | 'monthly' | 'quarterly' | 'annual' | 'on_event';
  triggerEvent?: 'joining_date' | 'work_anniversary' | 'birthday' | 'performance_cycle';
  validFrom: Date;
  validTo: Date;
  
  // Budget
  totalBudget?: number;
  usedBudget?: number;
  
  // Notifications
  notifications: {
    email: boolean;
    inApp: boolean;
  };
  
  // Status
  status: 'draft' | 'active' | 'paused' | 'expired';
  autoDisburse: boolean;
  
  // Stats
  totalAssigned: number;
  totalRedeemed: number;
  
  // Metadata
  corporateId: string;
  companyCode: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BenefitDisbursement {
  _id: string;
  policyId: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  rewardType: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled' | 'expired';
  disbursedAt: Date;
  expiresAt?: Date;
  redeemedAt?: Date;
  notes?: string;
}

export interface CreatePolicyDTO {
  name: string;
  title: string;
  type: string;
  description?: string;
  rewardType: 'points' | 'cash' | 'voucher';
  amount: number;
  
  // ✅ NEW: Schedule fields
  scheduleMode: 'manual' | 'automatic';
  scheduleType: 'one_time' | 'monthly' | 'quarterly' | 'half_yearly' | 'yearly';
  triggerDay: number | null;
  triggerMonth: number | null;
  yearlyTrigger: 'birthday' | 'work_anniversary' | 'custom_date' | null;
  oneTimeDate: string | null;
  notifyDaysBefore: number;
  
  validFrom: Date;
  validTo: Date;
  totalBudget?: number;
  notifications: { email: boolean; inApp: boolean };
  status: 'draft' | 'active';
  autoDisburse: boolean;
}