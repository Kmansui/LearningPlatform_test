import { useState } from 'react';
import { authApi } from '../api/authApi';
import type { LoginRequest, LoginResponse } from '../types/auth';

interface UseLoginReturn {
  login: (request: LoginRequest) => Promise<LoginResponse | null>;
  loading: boolean;
  error: string | null;
}

export const useLogin = (): UseLoginReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (request: LoginRequest): Promise<LoginResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await authApi.login(request);
      console.log('Login successful:', response);

      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('user', JSON.stringify(response.user));

      return response;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      console.error('Login failed:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
