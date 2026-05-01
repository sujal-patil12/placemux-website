import axiosInstance from '@/lib/axios';
import {
  ApiResponse,
  Batch,
  SubBatch,
  BatchStats,
  CreateBatchForm,
} from '@/types';

export const batchService = {
  getBatches: async () => {
    const { data } = await axiosInstance.get<ApiResponse<{ data: Batch[] }>>(
      '/admin/batches'
    );
    return data.data.data;
  },

  getBatchById: async (id: string) => {
    const { data } = await axiosInstance.get<ApiResponse<Batch>>(
      `/admin/batches/${id}`
    );
    return data.data;
  },

  getBatchStats: async (id: string) => {
    const { data } = await axiosInstance.get<ApiResponse<BatchStats>>(
      `/admin/batches/${id}/stats`
    );
    return data.data;
  },

  getSubBatches: async (batchId: string) => {
    const { data } = await axiosInstance.get<ApiResponse<{ data: SubBatch[] }>>(
      `/admin/batches/${batchId}/sub-batches`
    );
    return data.data.data;
  },

  createBatch: async (payload: CreateBatchForm) => {
    const { data } = await axiosInstance.post<ApiResponse<Batch>>(
      '/admin/batches',
      payload
    );
    return data.data;
  },

  updateBatch: async (
    id: string,
    payload: { name?: string; startDate?: string; duration?: number }
  ) => {
    const { data } = await axiosInstance.patch<ApiResponse<Batch>>(
      `/admin/batches/${id}`,
      payload
    );
    return data.data;
  },

  createSubBatch: async (name: string, batchId: string) => {
    const { data } = await axiosInstance.post<ApiResponse<SubBatch>>(
      '/admin/batches/sub-batches',
      { name, batchId }
    );
    return data.data;
  },

  updateSubBatch: async (id: string, name: string) => {
    const { data } = await axiosInstance.patch<ApiResponse<SubBatch>>(
      `/admin/batches/sub-batches/${id}`,
      { name }
    );
    return data.data;
  },
};
