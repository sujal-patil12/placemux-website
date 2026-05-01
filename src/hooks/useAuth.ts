import { useCallback } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services';
import { LoginRequest } from '@/types';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated, setUser, setLoading, logout } =
    useAuthStore();

  const login = useCallback(
    async (credentials: LoginRequest) => {
      try {
        setLoading(true);
        const response = await authService.login(credentials);
        setUser(response.user);
        toast.success('Logged in successfully!');
        
        // Route based on role
        if (response.user.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (response.user.role === 'CANDIDATE') {
          navigate('/student/dashboard');
        } else if (
          response.user.role === 'TEACHER' ||
          response.user.role === 'MANAGEMENT'
        ) {
          navigate('/teacher/dashboard');
        }
        return response;
      } catch (error: any) {
        const message =
          error.response?.data?.data?.message || 'Login failed. Please try again.';
        toast.error(message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setUser, setLoading, navigate]
  );

  const logoutUser = useCallback(async () => {
    try {
      setLoading(true);
      await authService.logout();
      logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error: any) {
      toast.error('Logout failed');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [logout, navigate, setLoading]);

  const logoutAllDevices = useCallback(async () => {
    try {
      setLoading(true);
      await authService.logoutAll();
      logout();
      toast.success('Logged out from all devices');
      navigate('/login');
    } catch (error: any) {
      toast.error('Failed to logout from all devices');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [logout, navigate, setLoading]);

  const getCurrentUser = useCallback(async () => {
    try {
      setLoading(true);
      const response = await authService.getCurrentUser();
      setUser(response);
      return response;
    } catch (error: any) {
      logout();
      throw error;
    } finally {
      setLoading(false);
    }
  }, [setUser, logout, setLoading]);

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logoutUser,
    logoutAllDevices,
    getCurrentUser,
  };
};
