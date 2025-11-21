import api from './axios';
import type { CreateUserRequest, UserResponse } from '../types/user';

export const userApi = {
  createUser: async (request: CreateUserRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/users', request);
    return response.data;
  },

  getUserById: async (id: number): Promise<UserResponse> => {
    const response = await api.get<UserResponse>(`/users/${id}`);
    return response.data;
  },

  getUserByEmail: async (email: string): Promise<UserResponse> => {
    const response = await api.get<UserResponse>(`/users/email/${email}`);
    return response.data;
  },
};
