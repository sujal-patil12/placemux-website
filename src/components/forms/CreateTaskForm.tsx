import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select, Textarea, Card } from '@/components/shared';
import { taskService } from '@/services';
import { useNotify } from '@/hooks';
import { useBatchStore } from '@/stores/batchStore';

const createTaskSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  dayNumber: z.number().int().min(1),
  batchId: z.string().min(1, 'Batch is required'),
});

type CreateTaskFormData = z.infer<typeof createTaskSchema>;

interface CreateTaskFormProps {
  batchId?: string;
  onSuccess?: () => void;
}

export const CreateTaskForm = ({ batchId: initialBatchId, onSuccess }: CreateTaskFormProps) => {
  const batches = useBatchStore((state) => state.batches);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<CreateTaskFormData>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      batchId: initialBatchId,
      dayNumber: 1,
    },
  });

  const selectedBatchId = watch('batchId');
  const selectedBatch = batches.find((b) => b.id === selectedBatchId);
  const maxDay = selectedBatch?.duration || 90;

  const notify = useNotify();

  const onSubmit = async (data: CreateTaskFormData) => {
    try {
      await taskService.createTask(data);
      notify.success('Task created successfully!');
      reset();
      onSuccess?.();
    } catch (error: any) {
      const message = error.response?.data?.data?.message || 'Failed to create task';
      notify.error(message);
    }
  };

  return (
    <Card title="Create New Task" className="max-w-md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select
          label="Batch"
          options={batches.map((b) => ({ value: b.id, label: b.name }))}
          error={errors.batchId?.message}
          {...register('batchId')}
        />

        <Input
          label="Task Title"
          placeholder="Build a REST API"
          error={errors.title?.message}
          {...register('title')}
        />

        <Input
          label="Day Number"
          type="number"
          min="1"
          max={maxDay}
          error={errors.dayNumber?.message}
          {...register('dayNumber', { valueAsNumber: true })}
          helperText={`Max: ${maxDay} days`}
        />

        <Textarea
          label="Description"
          placeholder="Full task instructions..."
          error={errors.description?.message}
          {...register('description')}
        />

        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full"
        >
          Create Task
        </Button>
      </form>
    </Card>
  );
};
