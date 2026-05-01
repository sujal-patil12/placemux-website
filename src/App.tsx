import { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from '@/stores/authStore';
import { useAuth } from '@/hooks';
import { ProtectedRoute, ErrorBoundary } from '@/components/shared';
import { LoginPage } from '@/components/auth/LoginPage';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { StudentDashboard } from '@/components/dashboard/StudentDashboard';
import { TeacherDashboard } from '@/components/dashboard/TeacherDashboard';
import { AdminUsersPage } from '@/pages/AdminUsersPage';
import { AdminBatchesPage } from '@/pages/AdminBatchesPage';
import { AdminTasksPage } from '@/pages/AdminTasksPage';

function App() {
  const { isAuthenticated } = useAuthStore();
  const { getCurrentUser } = useAuth();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await getCurrentUser();
      } catch (error) {
        // User is not authenticated
      }
    };

    checkAuth();
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/batches"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminBatchesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tasks"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminTasksPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATE']}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute allowedRoles={['TEACHER', 'MANAGEMENT']}>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              isAuthenticated ? <Navigate to="/student/dashboard" /> : <Navigate to="/login" />
            }
          />
        </Routes>

        <Toaster position="top-right" />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
