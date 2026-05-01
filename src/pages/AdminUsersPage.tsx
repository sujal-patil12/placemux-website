import { useState } from 'react';
import { Card, Button } from '@/components/shared';
import { CreateUserForm } from '@/components/forms/CreateUserForm';
import { UsersTable } from '@/components/tables/UsersTable';
import { UserFilters } from '@/types';
import { useNotify } from '@/hooks';
import { userService } from '@/services';
import { useUserStore } from '@/stores/userStore';
import { Plus, Upload } from 'lucide-react';

export const AdminUsersPage = () => {
  const notify = useNotify();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filters, setFilters] = useState<UserFilters>({ page: 1, limit: 20 });
  const deleteUser = useUserStore((state) => state.deleteUser);

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await userService.deleteUser(userId);
      deleteUser(userId);
      notify.success('User deleted successfully');
    } catch (error: any) {
      notify.error('Failed to delete user');
    }
  };

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const batchId = prompt('Enter Batch ID:');
      if (!batchId) return;

      await userService.bulkCreateUsers(file, batchId);
      notify.success('Users uploaded successfully!');
    } catch (error: any) {
      notify.error('Failed to upload users');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600 mt-1">Create, manage, and organize users</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setShowCreateForm(!showCreateForm)}
              variant="primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create User
            </Button>
            <label>
              <Button variant="secondary" as="span" className="cursor-pointer">
                <Upload className="h-4 w-4 mr-2" />
                Bulk Upload
              </Button>
              <input
                type="file"
                accept=".csv"
                onChange={handleBulkUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Create Form */}
          {showCreateForm && (
            <div className="lg:col-span-1">
              <CreateUserForm
                onSuccess={() => {
                  setShowCreateForm(false);
                  setFilters({ ...filters });
                }}
              />
            </div>
          )}

          {/* Users Table */}
          <div className={showCreateForm ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <UsersTable filters={filters} onDelete={handleDeleteUser} />
          </div>
        </div>
      </div>
    </div>
  );
};
