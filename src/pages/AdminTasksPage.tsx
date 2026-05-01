import { useState } from 'react';
import { Card, Button, Select } from '@/components/shared';
import { CreateTaskForm } from '@/components/forms/CreateTaskForm';
import { TasksTable } from '@/components/tables/TasksTable';
import { useBatchStore } from '@/stores/batchStore';
import { useTaskStore } from '@/stores/taskStore';
import { userService } from '@/services';
import { useNotify } from '@/hooks';
import { taskService } from '@/services';
import { Plus } from 'lucide-react';

export const AdminTasksPage = () => {
  const notify = useNotify();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [selectedDayNumber, setSelectedDayNumber] = useState('');
  const batches = useBatchStore((state) => state.batches);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const filters = {
    batchId: selectedBatchId,
    dayNumber: selectedDayNumber ? parseInt(selectedDayNumber) : undefined,
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(taskId);
      deleteTask(taskId);
      notify.success('Task deleted successfully');
    } catch (error: any) {
      notify.error('Failed to delete task');
    }
  };

  const selectedBatch = batches.find((b) => b.id === selectedBatchId);
  const maxDay = selectedBatch?.duration || 90;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
            <p className="text-gray-600 mt-1">Create and organize daily tasks</p>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            variant="primary"
            disabled={!selectedBatchId}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Task
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Select Batch"
              options={batches.map((b) => ({ value: b.id, label: b.name }))}
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              placeholder="Choose a batch"
            />
            <Select
              label="Filter by Day"
              options={Array.from({ length: maxDay }, (_, i) => ({
                value: String(i + 1),
                label: `Day ${i + 1}`,
              }))}
              value={selectedDayNumber}
              onChange={(e) => setSelectedDayNumber(e.target.value)}
              placeholder="All days"
              disabled={!selectedBatchId}
            />
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Create Form */}
          {showCreateForm && selectedBatchId && (
            <div className="lg:col-span-1">
              <CreateTaskForm
                batchId={selectedBatchId}
                onSuccess={() => {
                  setShowCreateForm(false);
                }}
              />
            </div>
          )}

          {/* Tasks Table */}
          <div className={showCreateForm && selectedBatchId ? 'lg:col-span-3' : 'lg:col-span-4'}>
            {selectedBatchId ? (
              <TasksTable
                filters={filters as any}
                onDelete={handleDeleteTask}
              />
            ) : (
              <Card>
                <div className="text-center py-12 text-gray-500">
                  Select a batch to view and create tasks
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
