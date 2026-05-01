import axiosInstance from '@/lib/axios';
import {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  User,
  PasswordResetRequest,
  OTPVerifyRequest,
  SetupOTPResponse,
} from '@/types';

export const authService = {
  login: async (credentials: LoginRequest) => {
    const { data } = await axiosInstance.post<ApiResponse<LoginResponse>>(
      '/auth/login',
      credentials
    );
    return data.data;
  },

  refresh: async () => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/refresh'
    );
    return data.data;
  },

  logout: async () => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/logout'
    );
    return data.data;
  },

  logoutAll: async () => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/logout-all'
    );
    return data.data;
  },

  getCurrentUser: async () => {
    const { data } = await axiosInstance.get<ApiResponse<User>>('/auth/me');
    return data.data;
  },

  forgotPassword: async (email: string) => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/forgot-password',
      { email }
    );
    return data.data;
  },

  verifyOTP: async (payload: OTPVerifyRequest) => {
    const { data } = await axiosInstance.post<ApiResponse<SetupOTPResponse>>(
      '/auth/verify-otp',
      payload
    );
    return data.data;
  },

  resetPassword: async (payload: PasswordResetRequest) => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/reset-password',
      payload
    );
    return data.data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/change-password',
      { currentPassword, newPassword }
    );
    return data.data;
  },

  setPassword: async (email: string) => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/set-password',
      { email }
    );
    return data.data;
  },

  verifySetupOTP: async (payload: OTPVerifyRequest) => {
    const { data } = await axiosInstance.post<ApiResponse<SetupOTPResponse>>(
      '/auth/verify-setup-otp',
      payload
    );
    return data.data;
  },

  setInitialPassword: async (email: string, otp: string, password: string) => {
    const { data } = await axiosInstance.post<ApiResponse<{ message: string }>>(
      '/auth/set-initial-password',
      { email, otp, password }
    );
    return data.data;
  },
};
