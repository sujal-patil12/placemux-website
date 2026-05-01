import { create } from 'zustand';
import { Batch, SubBatch } from '@/types';

interface BatchState {
  batches: Batch[];
  selectedBatch: Batch | null;
  subBatches: SubBatch[];

  setBatches: (batches: Batch[]) => void;
  setSelectedBatch: (batch: Batch | null) => void;
  setSubBatches: (subBatches: SubBatch[]) => void;
  addBatch: (batch: Batch) => void;
  updateBatch: (updatedBatch: Batch) => void;
  addSubBatch: (subBatch: SubBatch) => void;
  updateSubBatch: (updatedSubBatch: SubBatch) => void;
  clear: () => void;
}

export const useBatchStore = create<BatchState>((set) => ({
  batches: [],
  selectedBatch: null,
  subBatches: [],

  setBatches: (batches: Batch[]) =>
    set({ batches }),

  setSelectedBatch: (batch: Batch | null) =>
    set({ selectedBatch: batch }),

  setSubBatches: (subBatches: SubBatch[]) =>
    set({ subBatches }),

  addBatch: (batch: Batch) =>
    set((state) => ({
      batches: [batch, ...state.batches],
    })),

  updateBatch: (updatedBatch: Batch) =>
    set((state) => ({
      batches: state.batches.map((b) =>
        b.id === updatedBatch.id ? updatedBatch : b
      ),
    })),

  addSubBatch: (subBatch: SubBatch) =>
    set((state) => ({
      subBatches: [...state.subBatches, subBatch],
    })),

  updateSubBatch: (updatedSubBatch: SubBatch) =>
    set((state) => ({
      subBatches: state.subBatches.map((sb) =>
        sb.id === updatedSubBatch.id ? updatedSubBatch : sb
      ),
    })),

  clear: () =>
    set({
      batches: [],
      selectedBatch: null,
      subBatches: [],
    }),
}));
