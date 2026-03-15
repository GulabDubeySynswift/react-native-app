import { apiClient } from './apiClient';
import { AuthResponse } from '../types/user';

export const loginApi = async (email: string, password: string) => {
  const response = await apiClient.post<AuthResponse>('/auth/login', {
    email,
    password,
  });
  return response.data;
};
