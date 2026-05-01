import axiosInstance from '@/lib/axios';
import {
  ApiResponse,
  Task,
  TaskWithSubmissions,
  Submission,
  TaskFilters,
  CreateTaskForm,
  EvaluateSubmissionForm,
} from '@/types';

interface TasksListResponse {
  data: Task[];
}

interface SubmissionsListResponse {
  data: Submission[];
}

export const taskService = {
  getTasks: async (filters: TaskFilters) => {
    const { data } = await axiosInstance.get<ApiResponse<TasksListResponse>>(
      '/admin/tasks',
      { params: filters }
    );
    return data.data.data;
  },

  getTaskById: async (id: string) => {
    const { data } = await axiosInstance.get<ApiResponse<TaskWithSubmissions>>(
      `/admin/tasks/${id}`
    );
    return data.data;
  },

  createTask: async (payload: CreateTaskForm) => {
    const { data } = await axiosInstance.post<ApiResponse<Task>>(
      '/admin/tasks',
      payload
    );
    return data.data;
  },

  updateTask: async (
    id: string,
    payload: { title?: string; description?: string }
  ) => {
    const { data } = await axiosInstance.patch<ApiResponse<Task>>(
      `/admin/tasks/${id}`,
      payload
    );
    return data.data;
  },

  deleteTask: async (id: string) => {
    const { data } = await axiosInstance.delete<ApiResponse<{ message: string }>>(
      `/admin/tasks/${id}`
    );
    return data.data;
  },

  getSubmissions: async (filters?: {
    taskId?: string;
    userId?: string;
    status?: string;
  }) => {
    const { data } = await axiosInstance.get<
      ApiResponse<SubmissionsListResponse>
    >('/admin/tasks/submissions', { params: filters });
    return data.data.data;
  },

  evaluateSubmission: async (
    submissionId: string,
    payload: EvaluateSubmissionForm
  ) => {
    const { data } = await axiosInstance.patch<ApiResponse<Submission>>(
      `/admin/tasks/submissions/${submissionId}/evaluate`,
      payload
    );
    return data.data;
  },
};
