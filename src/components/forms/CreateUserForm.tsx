import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select, Card } from '@/components/shared';
import { userService } from '@/services';
import { useNotify } from '@/hooks';

const createUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  role: z.enum(['CANDIDATE', 'TEACHER', 'ADMIN', 'MANAGEMENT']),
});

type CreateUserFormData = z.infer<typeof createUserSchema>;

interface CreateUserFormProps {
  batchId?: string;
  onSuccess?: () => void;
}

export const CreateUserForm = ({ batchId, onSuccess }: CreateUserFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
  });

  const notify = useNotify();

  const onSubmit = async (data: CreateUserFormData) => {
    try {
      await userService.createUser({
        ...data,
        batchId,
      });
      notify.success('User created successfully!');
      reset();
      onSuccess?.();
    } catch (error: any) {
      const message = error.response?.data?.data?.message || 'Failed to create user';
      notify.error(message);
    }
  };

  return (
    <Card title="Create New User" className="max-w-md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Select
          label="Role"
          options={[
            { value: 'CANDIDATE', label: 'Student' },
            { value: 'TEACHER', label: 'Teacher' },
            { value: 'ADMIN', label: 'Admin' },
            { value: 'MANAGEMENT', label: 'Management' },
          ]}
          error={errors.role?.message}
          {...register('role')}
        />

        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full"
        >
          Create User
        </Button>
      </form>
    </Card>
  );
};
