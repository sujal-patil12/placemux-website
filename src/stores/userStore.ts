import { create } from 'zustand';
import { UserWithBatch, UserFilters } from '@/types';

interface UserState {
  users: UserWithBatch[];
  total: number;
  page: number;
  limit: number;
  filters: UserFilters;
  
  setUsers: (users: UserWithBatch[]) => void;
  setPagination: (total: number, page: number, limit: number) => void;
  setFilters: (filters: UserFilters) => void;
  updateUser: (updatedUser: UserWithBatch) => void;
  addUser: (user: UserWithBatch) => void;
  deleteUser: (id: string) => void;
  clear: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  total: 0,
  page: 1,
  limit: 20,
  filters: { page: 1, limit: 20 },

  setUsers: (users: UserWithBatch[]) =>
    set({ users }),

  setPagination: (total: number, page: number, limit: number) =>
    set({ total, page, limit }),

  setFilters: (filters: UserFilters) =>
    set({ filters }),

  updateUser: (updatedUser: UserWithBatch) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === updatedUser.id ? updatedUser : u
      ),
    })),

  addUser: (user: UserWithBatch) =>
    set((state) => ({
      users: [user, ...state.users],
    })),

  deleteUser: (id: string) =>
    set((state) => ({
      users: state.users.filter((u) => u.id !== id),
    })),

  clear: () =>
    set({
      users: [],
      total: 0,
      page: 1,
      limit: 20,
      filters: { page: 1, limit: 20 },
    }),
}));
