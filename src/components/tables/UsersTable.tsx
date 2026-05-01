import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services';
import { useUserStore } from '@/stores/userStore';
import { Card, Button } from '@/components/shared';
import { Trash2, Edit2 } from 'lucide-react';
import { UserFilters } from '@/types';

interface UsersTableProps {
  filters: UserFilters;
  onEdit?: (userId: string) => void;
  onDelete?: (userId: string) => void;
}

export const UsersTable = ({ filters, onEdit, onDelete }: UsersTableProps) => {
  const setUsers = useUserStore((state) => state.setUsers);
  const users = useUserStore((state) => state.users);
  const setPagination = useUserStore((state) => state.setPagination);

  const { isLoading, error } = useQuery({
    queryKey: ['users', filters],
    queryFn: async () => {
      const data = await userService.getUsers(filters);
      setUsers(data.items);
      setPagination(data.total, data.page, data.limit);
      return data;
    },
  });

  if (isLoading) {
    return <Card><div className="text-center py-8">Loading users...</div></Card>;
  }

  if (error) {
    return (
      <Card>
        <div className="text-center py-8 text-red-600">Error loading users</div>
      </Card>
    );
  }

  return (
    <Card title={`Users (${users.length})`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Batch</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-900">{user.name}</td>
                <td className="py-3 px-4 text-gray-600">{user.email}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {user.role}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      user.status === 'APPROVED'
                        ? 'bg-green-100 text-green-800'
                        : user.status === 'REJECTED'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{user.batch?.name || '-'}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => onEdit?.(user.id)}
                    className="text-blue-600 hover:text-blue-700"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete?.(user.id)}
                    className="text-red-600 hover:text-red-700"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="text-center py-8 text-gray-500">No users found</div>
        )}
      </div>
    </Card>
  );
};
