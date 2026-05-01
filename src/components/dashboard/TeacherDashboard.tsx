import { useAuthStore } from '@/stores/authStore';
import { Button, Card } from '@/components/shared';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { LogOut, Users, BookOpen, ListTodo, CheckCircle } from 'lucide-react';

export const TeacherDashboard = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const { logoutUser } = useAuth();

  const handleLogout = async () => {
    await logoutUser();
  };

  const menuItems = [
    {
      title: 'Sessions',
      icon: <BookOpen className="h-8 w-8" />,
      description: 'Manage live classes',
      color: 'from-blue-50 to-cyan-50',
      onClick: () => navigate('/teacher/sessions'),
    },
    {
      title: 'Study Materials',
      icon: <BookOpen className="h-8 w-8" />,
      description: 'Upload study materials',
      color: 'from-purple-50 to-pink-50',
      onClick: () => navigate('/teacher/materials'),
    },
    {
      title: 'Tasks',
      icon: <ListTodo className="h-8 w-8" />,
      description: 'Create & manage tasks',
      color: 'from-green-50 to-emerald-50',
      onClick: () => navigate('/teacher/tasks'),
    },
    {
      title: 'Evaluate Submissions',
      icon: <CheckCircle className="h-8 w-8" />,
      description: 'Score & provide feedback',
      color: 'from-orange-50 to-red-50',
      onClick: () => navigate('/teacher/submissions'),
    },
    {
      title: 'Student Management',
      icon: <Users className="h-8 w-8" />,
      description: 'View & manage students',
      color: 'from-indigo-50 to-purple-50',
      onClick: () => navigate('/teacher/students'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
            <p className="text-sm text-gray-500">Manage your courses and students</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right text-sm">
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-gray-500">{user?.role}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Welcome back, {user?.name}!</h2>
          <p className="text-gray-600">Manage your classes, students, and assignments</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Students', value: '125', icon: '👥' },
            { label: 'Active Tasks', value: '12', icon: '📋' },
            { label: 'Pending Reviews', value: '47', icon: '📝' },
            { label: 'Avg Score', value: '88%', icon: '⭐' },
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

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={item.onClick}
              className={`bg-gradient-to-br ${item.color} rounded-lg p-6 text-left hover:shadow-lg transition cursor-pointer`}
            >
              <div className="text-cyan-600 mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </button>
          ))}
        </div>

        {/* Recent Activity */}
        <Card title="Recent Activity" className="mt-8">
          <div className="space-y-4">
            {[
              { type: 'Submission', message: 'Alice submitted Task Day 15', time: '2 hours ago' },
              { type: 'Material', message: 'New study material uploaded', time: '5 hours ago' },
              { type: 'Class', message: 'Completed live class session', time: '1 day ago' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-start justify-between pb-4 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{activity.message}</p>
                  <p className="text-sm text-gray-500">{activity.type}</p>
                </div>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
};
