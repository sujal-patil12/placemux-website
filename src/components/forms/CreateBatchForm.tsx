import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select, Card } from '@/components/shared';
import { batchService } from '@/services';
import { useNotify } from '@/hooks';

const createBatchSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  startDate: z.string(),
  duration: z.number().int().min(1).max(365).optional(),
});

type CreateBatchFormData = z.infer<typeof createBatchSchema>;

interface CreateBatchFormProps {
  onSuccess?: () => void;
}

export const CreateBatchForm = ({ onSuccess }: CreateBatchFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateBatchFormData>({
    resolver: zodResolver(createBatchSchema),
    defaultValues: {
      duration: 90,
    },
  });

  const notify = useNotify();

  const onSubmit = async (data: CreateBatchFormData) => {
    try {
      await batchService.createBatch(data as any);
      notify.success('Batch created successfully!');
      reset();
      onSuccess?.();
    } catch (error: any) {
      const message = error.response?.data?.data?.message || 'Failed to create batch';
      notify.error(message);
    }
  };

  return (
    <Card title="Create New Batch" className="max-w-md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Batch Name"
          placeholder="Cohort 2025 - Batch A"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Start Date"
          type="date"
          error={errors.startDate?.message}
          {...register('startDate')}
        />

        <Input
          label="Duration (days)"
          type="number"
          min="1"
          max="365"
          error={errors.duration?.message}
          {...register('duration', { valueAsNumber: true })}
        />

        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full"
        >
          Create Batch
        </Button>
      </form>
    </Card>
  );
};
