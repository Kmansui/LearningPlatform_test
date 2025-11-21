import { useState } from 'react';
import { userApi } from '../api/userApi';
import type { CreateUserRequest, UserResponse, ErrorResponse } from '../types/user';

interface UseSignupReturn {
  signup: (request: CreateUserRequest) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: boolean;
  user: UserResponse | null;
}

export const useSignup = (): UseSignupReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState<UserResponse | null>(null);

  const signup = async (request: CreateUserRequest) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await userApi.createUser(request);
      setUser(response);
      setSuccess(true);
      console.log('Signup successful:', response);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'An error occurred during signup';
      setError(errorMessage);
      console.error('Signup failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error, success, user };
};
