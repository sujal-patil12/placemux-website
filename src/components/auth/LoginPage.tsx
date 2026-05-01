import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth, useNotify } from '@/hooks';
import { Button, Input, Card } from '@/components/shared';
import { useNavigate } from 'react-router-dom';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { login, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'forgot'>('login');
  const [forgotEmail, setForgotEmail] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
    } catch (error) {
      // Error is already handled in useAuth
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) return;
    // TODO: Implement forgot password flow
    navigate('/reset-password', { state: { email: forgotEmail } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            ALTRODAV
          </h1>
          <p className="text-gray-600 mt-2">Industry Immersion Platform</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2 text-center font-medium border-b-2 transition ${
              activeTab === 'login'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab('forgot')}
            className={`flex-1 py-2 text-center font-medium border-b-2 transition ${
              activeTab === 'forgot'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Forgot Password
          </button>
        </div>

        {/* Login Tab */}
        {activeTab === 'login' && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full"
            >
              Sign In
            </Button>
          </form>
        )}

        {/* Forgot Password Tab */}
        {activeTab === 'forgot' && (
          <div className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter registered email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
            <p className="text-sm text-gray-600">
              An OTP will be sent to your email for password reset.
            </p>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleForgotPassword}
            >
              Send Reset Code
            </Button>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>Need help? Contact your administrator</p>
        </div>
      </Card>
    </div>
  );
};
