import { useAuthStore } from '@/stores/authStore';
import { Button, Card } from '@/components/shared';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { LogOut, BookOpen, FileText, CheckCircle, Clock } from 'lucide-react';

export const StudentDashboard = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const { logoutUser } = useAuth();

  const handleLogout = async () => {
    await logoutUser();
  };

  // Mock progress data - Day 1-90
  const progressDays = Array.from({ length: 90 }, (_, i) => i + 1);
  const completedDays = 15;
  const currentDay = 16;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-sm text-gray-500">90-Day Intensive Program</p>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Day Progress */}
          <div className="lg:col-span-1">
            <Card title="Your Progress" className="sticky top-20">
              <div className="mb-4 text-center">
                <div className="text-3xl font-bold text-blue-600">{completedDays}</div>
                <p className="text-sm text-gray-600">of 90 Days Completed</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(completedDays / 90) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {progressDays.map((day) => {
                  let bgColor = 'bg-gray-100 text-gray-600';
                  if (day < currentDay) bgColor = 'bg-green-100 text-green-700';
                  if (day === currentDay) bgColor = 'bg-blue-100 text-blue-700';
                  if (day > currentDay) bgColor = 'bg-gray-50 text-gray-400';

                  return (
                    <div
                      key={day}
                      className={`${bgColor} rounded text-xs font-medium py-1 text-center cursor-pointer hover:shadow-md transition`}
                      title={`Day ${day}`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-green-500"></div>
                  <span className="text-gray-600">Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-blue-500"></div>
                  <span className="text-gray-600">Current</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-gray-300"></div>
                  <span className="text-gray-600">Locked</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Classes Attended', value: '45', icon: '🎓' },
                { label: 'Tasks Completed', value: '52', icon: '✓' },
                { label: 'Score Average', value: '92%', icon: '📊' },
                { label: 'Days Remaining', value: '75', icon: '⏳' },
              ].map((stat) => (
                <Card key={stat.label} className="text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Navigation Tabs */}
            <Card title="Today's Activities">
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="text-3xl">🎓</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Live Class - Day 16</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Advanced JavaScript Concepts (2:00 PM - 4:00 PM)
                    </p>
                    <Button size="sm" variant="ghost" className="mt-2">
                      Join Class →
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="text-3xl">📚</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Study Materials - Week 3</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      New materials have been uploaded for review
                    </p>
                    <Button size="sm" variant="ghost" className="mt-2">
                      View Materials →
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📋</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Today's Task - Day 16</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Build a task management app using React and TypeScript
                    </p>
                    <Button size="sm" variant="ghost" className="mt-2">
                      Attempt Task →
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
