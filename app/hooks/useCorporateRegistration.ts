// hooks/useCorporateRegistration.ts
import { useState } from 'react';
import { api } from '../services/corporateService';

interface UseCorporateRegistrationReturn {
  register: (data: any) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export const useCorporateRegistration = (): UseCorporateRegistrationReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (data: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.registerCorporate(data);
      
      if (!response.success) {
        throw new Error(response.message);
      }
      
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
};