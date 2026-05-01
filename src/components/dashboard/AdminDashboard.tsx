import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { Button, Card } from '@/components/shared';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { Users, Package, ListTodo, BarChart3, Settings, LogOut } from 'lucide-react';

export const AdminDashboard = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const { logoutUser, logoutAllDevices } = useAuth();
  const [showLogoutOptions, setShowLogoutOptions] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
  };

  const handleLogoutAll = async () => {
    await logoutAllDevices();
  };

  const menuItems = [
    {
      title: 'Analytics',
      icon: <BarChart3 className="h-8 w-8" />,
      description: 'View performance metrics',
      color: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      onClick: () => navigate('/admin/analytics'),
    },
    {
      title: 'User Management',
      icon: <Users className="h-8 w-8" />,
      description: 'Manage users & roles',
      color: 'from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200',
      onClick: () => navigate('/admin/users'),
    },
    {
      title: 'Batch Management',
      icon: <Package className="h-8 w-8" />,
      description: 'Create & manage batches',
      color: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      onClick: () => navigate('/admin/batches'),
    },
    {
      title: 'Task Management',
      icon: <ListTodo className="h-8 w-8" />,
      description: 'Create & assign tasks',
      color: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200',
      onClick: () => navigate('/admin/tasks'),
    },
    {
      title: 'Monitoring',
      icon: <BarChart3 className="h-8 w-8" />,
      description: 'Monitor submissions',
      color: 'from-indigo-50 to-purple-50',
      borderColor: 'border-indigo-200',
      onClick: () => navigate('/admin/monitoring'),
    },
    {
      title: 'Settings',
      icon: <Settings className="h-8 w-8" />,
      description: 'System settings',
      color: 'from-gray-50 to-slate-50',
      borderColor: 'border-gray-200',
      onClick: () => navigate('/admin/settings'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">Manage the entire LMS platform</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right text-sm">
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-gray-500">{user?.role}</p>
            </div>
            <div className="relative">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowLogoutOptions(!showLogoutOptions)}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
              {showLogoutOptions && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700"
                  >
                    Logout from this device
                  </button>
                  <button
                    onClick={handleLogoutAll}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-red-600 border-t border-gray-200"
                  >
                    Logout from all devices
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Welcome back, {user?.name}!</h2>
          <p className="text-gray-600">Select an option below to manage your LMS platform.</p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={item.onClick}
              className={`bg-gradient-to-br ${item.color} border ${item.borderColor} rounded-lg p-6 text-left hover:shadow-lg transition cursor-pointer`}
            >
              <div className="text-blue-600 mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </button>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: '245', icon: '👥' },
            { label: 'Active Batches', value: '8', icon: '📦' },
            { label: 'Total Tasks', value: '720', icon: '✓' },
            { label: 'Submissions', value: '3,426', icon: '📤' },
          ].map((stat) => (
            <Card key={stat.label}>
              <div className="text-center py-4">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};
