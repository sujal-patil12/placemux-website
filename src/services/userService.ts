import axiosInstance from '@/lib/axios';
import {
  ApiResponse,
  User,
  UserWithBatch,
  UserFilters,
  PaginatedResponse,
  CreateUserForm,
} from '@/types';

interface UsersListResponse extends PaginatedResponse<UserWithBatch> {}

export const userService = {
  getUsers: async (filters: UserFilters) => {
    const { data } = await axiosInstance.get<ApiResponse<UsersListResponse>>(
      '/admin/users',
      { params: filters }
    );
    return data.data;
  },

  getPendingUsers: async () => {
    const { data } = await axiosInstance.get<ApiResponse<{ users: User[] }>>(
      '/admin/users/pending'
    );
    return data.data;
  },

  getUserById: async (id: string) => {
    const { data } = await axiosInstance.get<ApiResponse<UserWithBatch>>(
      `/admin/users/${id}`
    );
    return data.data;
  },

  createUser: async (payload: CreateUserForm) => {
    const { data } = await axiosInstance.post<
      ApiResponse<{ message: string; user: User }>
    >('/admin/users', payload);
    return data.data;
  },

  bulkCreateUsers: async (file: File, batchId: string, subBatchId?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('batchId', batchId);
    if (subBatchId) {
      formData.append('subBatchId', subBatchId);
    }

    const { data } = await axiosInstance.post<
      ApiResponse<{
        message: string;
        summary: {
          created: number;
          restored: number;
          batchAssigned: { batchId: string; subBatchId: string | null };
        };
        users: Array<{ id: string; name: string; email: string }>;
        emailWarning?: string;
      }>
    >('/admin/users/bulk', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data.data;
  },

  bulkAssignBatch: async (
    file: File,
    batchId: string,
    subBatchId?: string
  ) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('batchId', batchId);
    if (subBatchId) {
      formData.append('subBatchId', subBatchId);
    }

    const { data } = await axiosInstance.patch<
      ApiResponse<{
        message: string;
        updated: number;
        batchId: string;
        subBatchId: string | null;
        warning?: string;
      }>
    >('/admin/users/bulk-assign-batch', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data.data;
  },

  updateUser: async (id: string, payload: { name?: string; role?: string }) => {
    const { data } = await axiosInstance.patch<ApiResponse<User>>(
      `/admin/users/${id}`,
      payload
    );
    return data.data;
  },

  updateUserStatus: async (id: string, status: string) => {
    const { data } = await axiosInstance.patch<ApiResponse<User>>(
      `/admin/users/${id}/status`,
      { status }
    );
    return data.data;
  },

  updateUserBatch: async (
    id: string,
    batchId: string,
    subBatchId?: string | null
  ) => {
    const { data } = await axiosInstance.patch<ApiResponse<User>>(
      `/admin/users/${id}/batch`,
      { batchId, subBatchId }
    );
    return data.data;
  },

  deleteUser: async (id: string) => {
    const { data } = await axiosInstance.delete<
      ApiResponse<{ message: string }>
    >(`/admin/users/${id}`);
    return data.data;
  },
};
