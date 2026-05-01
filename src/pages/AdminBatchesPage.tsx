import { useState } from 'react';
import { Card, Button } from '@/components/shared';
import { CreateBatchForm } from '@/components/forms/CreateBatchForm';
import { BatchesTable } from '@/components/tables/BatchesTable';
import { useBatchStore } from '@/stores/batchStore';
import { useNotify } from '@/hooks';
import { batchService } from '@/services';
import { Plus } from 'lucide-react';

export const AdminBatchesPage = () => {
  const notify = useNotify();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const batches = useBatchStore((state) => state.batches);
  const setBatches = useBatchStore((state) => state.setBatches);

  const handleRefreshBatches = async () => {
    try {
      const data = await batchService.getBatches();
      setBatches(data);
    } catch (error: any) {
      notify.error('Failed to load batches');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Batch Management</h1>
            <p className="text-gray-600 mt-1">Create and manage training batches</p>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            variant="primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Batch
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Create Form */}
          {showCreateForm && (
            <div className="lg:col-span-1">
              <CreateBatchForm
                onSuccess={() => {
                  setShowCreateForm(false);
                  handleRefreshBatches();
                }}
              />
            </div>
          )}

          {/* Batches Table */}
          <div className={showCreateForm ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <BatchesTable />
          </div>
        </div>

        {/* Batch Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Total Batches', value: batches.length },
            {
              label: 'Total Users',
              value: batches.reduce((sum, b) => sum + (b._count?.users || 0), 0),
            },
            {
              label: 'Total Tasks',
              value: batches.reduce((sum, b) => sum + (b._count?.tasks || 0), 0),
            },
          ].map((stat) => (
            <Card key={stat.label}>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
