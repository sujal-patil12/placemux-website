import { useQuery } from '@tanstack/react-query';
import { batchService } from '@/services';
import { useBatchStore } from '@/stores/batchStore';
import { Card, Button } from '@/components/shared';
import { Edit2 } from 'lucide-react';

interface BatchesTableProps {
  onEdit?: (batchId: string) => void;
}

export const BatchesTable = ({ onEdit }: BatchesTableProps) => {
  const setBatches = useBatchStore((state) => state.setBatches);
  const batches = useBatchStore((state) => state.batches);

  const { isLoading } = useQuery({
    queryKey: ['batches'],
    queryFn: async () => {
      const data = await batchService.getBatches();
      setBatches(data);
      return data;
    },
  });

  if (isLoading) {
    return <Card><div className="text-center py-8">Loading batches...</div></Card>;
  }

  return (
    <Card title={`All Batches (${batches.length})`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Duration</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Start Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Users</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Tasks</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => (
              <tr key={batch.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 font-medium text-gray-900">{batch.name}</td>
                <td className="py-3 px-4 text-gray-600">{batch.duration} days</td>
                <td className="py-3 px-4 text-gray-600">
                  {new Date(batch.startDate).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
                    {batch._count?.users || 0}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm font-medium">
                    {batch._count?.tasks || 0}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => onEdit?.(batch.id)}
                    className="text-blue-600 hover:text-blue-700"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {batches.length === 0 && (
          <div className="text-center py-8 text-gray-500">No batches found</div>
        )}
      </div>
    </Card>
  );
};
