// Auth & User Types
export type UserRole = 'ADMIN' | 'TEACHER' | 'MANAGEMENT' | 'CANDIDATE';
export type UserStatus = 'PENDING' | 'PENDING_SETUP' | 'APPROVED' | 'REJECTED' | 'ON_HOLD';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  batchId: string | null;
  subBatchId: string | null;
  createdAt: string;
}

export interface UserWithBatch extends User {
  batch?: Batch | null;
  subBatch?: SubBatch | null;
}

// Batch Types
export interface Batch {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  duration: number; // in days (typically 90)
  _count?: {
    users: number;
    subBatches: number;
    tasks: number;
  };
  createdAt: string;
}

export interface SubBatch {
  id: string;
  name: string;
  batchId: string;
}

export interface BatchStats {
  totalUsers: number;
  usersByStatus: Array<{
    _count: number;
    status: UserStatus;
  }>;
  totalTasks: number;
  totalSubmissions: number;
  approvedSubmissions: number;
  submissionRate: string;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  dayNumber: number;
  date: string;
  batchId: string;
  subBatchId: string | null;
  subBatch?: SubBatch | null;
  _count?: {
    submissions: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Submission Types
export interface Submission {
  id: string;
  taskId: string;
  userId: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
  evaluatedAt?: string;
}

export interface TaskWithSubmissions extends Task {
  submissions?: Submission[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: User;
}

export interface PasswordResetRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface OTPVerifyRequest {
  email: string;
  otp: string;
}

export interface SetupOTPResponse {
  message: string;
  valid: boolean;
}

// Form Types
export interface CreateUserForm {
  name: string;
  email: string;
  role?: UserRole;
  batchId?: string;
}

export interface CreateBatchForm {
  name: string;
  startDate: string;
  duration?: number;
}

export interface CreateTaskForm {
  title: string;
  description: string;
  dayNumber: number;
  batchId: string;
  subBatchId?: string;
}

export interface EvaluateSubmissionForm {
  score: number;
  feedback?: string;
}

// Pagination & Filtering
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface UserFilters extends PaginationParams {
  status?: UserStatus;
  role?: UserRole;
  batchId?: string;
}

export interface TaskFilters {
  batchId: string;
  dayNumber?: number;
}
