import { create } from 'zustand';
import { Task, Submission } from '@/types';

interface TaskState {
  tasks: Task[];
  selectedTask: Task | null;
  submissions: Submission[];

  setTasks: (tasks: Task[]) => void;
  setSelectedTask: (task: Task | null) => void;
  setSubmissions: (submissions: Submission[]) => void;
  addTask: (task: Task) => void;
  updateTask: (updatedTask: Task) => void;
  deleteTask: (id: string) => void;
  updateSubmission: (submissionId: string, submission: Submission) => void;
  clear: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  selectedTask: null,
  submissions: [],

  setTasks: (tasks: Task[]) =>
    set({ tasks }),

  setSelectedTask: (task: Task | null) =>
    set({ selectedTask: task }),

  setSubmissions: (submissions: Submission[]) =>
    set({ submissions }),

  addTask: (task: Task) =>
    set((state) => ({
      tasks: [task, ...state.tasks],
    })),

  updateTask: (updatedTask: Task) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === updatedTask.id ? updatedTask : t
      ),
    })),

  deleteTask: (id: string) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),

  updateSubmission: (submissionId: string, submission: Submission) =>
    set((state) => ({
      submissions: state.submissions.map((s) =>
        s.id === submissionId ? submission : s
      ),
    })),

  clear: () =>
    set({
      tasks: [],
      selectedTask: null,
      submissions: [],
    }),
}));
