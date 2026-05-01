import { useQuery } from '@tanstack/react-query';
import { taskService } from '@/services';
import { useTaskStore } from '@/stores/taskStore';
import { Card } from '@/components/shared';
import { Edit2, Trash2 } from 'lucide-react';
import { TaskFilters } from '@/types';

interface TasksTableProps {
  filters: TaskFilters;
  onEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

export const TasksTable = ({ filters, onEdit, onDelete }: TasksTableProps) => {
  const setTasks = useTaskStore((state) => state.setTasks);
  const tasks = useTaskStore((state) => state.tasks);

  const { isLoading } = useQuery({
    queryKey: ['tasks', filters],
    queryFn: async () => {
      const data = await taskService.getTasks(filters);
      setTasks(data);
      return data;
    },
  });

  if (isLoading) {
    return <Card><div className="text-center py-8">Loading tasks...</div></Card>;
  }

  return (
    <Card title={`Tasks (${tasks.length})`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Day</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Title</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Submissions</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm">
                    Day {task.dayNumber}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-gray-900">{task.title}</td>
                <td className="py-3 px-4 text-gray-600">
                  {new Date(task.date).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">
                  <span className="text-gray-600">{task._count?.submissions || 0}</span>
                </td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => onEdit?.(task.id)}
                    className="text-blue-600 hover:text-blue-700"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete?.(task.id)}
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

        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500">No tasks found</div>
        )}
      </div>
    </Card>
  );
};
