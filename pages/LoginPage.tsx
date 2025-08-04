
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Role } from '../types';
import Spinner from '../components/ui/Spinner';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email);
    } catch (error) {
      // Error toast is handled in auth context
      console.error(error);
      setLoading(false);
    }
  };
  
  // This effect will run after the user state is updated
  React.useEffect(() => {
    if (user) {
        switch (user.role) {
            case Role.ADMIN:
                navigate('/admin/dashboard');
                break;
            case Role.DOCTOR:
            case Role.NURSE:
                navigate('/dashboard/provider');
                break;
            case Role.PATIENT:
                navigate('/dashboard/patient');
                break;
            default:
                navigate('/');
        }
    }
  }, [user, navigate]);

  return (
    <div className="flex justify-center items-center py-12">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
           <p className="mt-2 text-center text-sm text-gray-600">
            Use `patient@test.com`, `doctor@test.com`, or `admin@test.com` to log in.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <Input
            id="email"
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Spinner size="sm"/> : 'Sign in'}
            </Button>
          </div>
        </form>
         <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link to="/signup" className="font-medium text-primary-dark hover:text-primary-light">
              create a new account
            </Link>
          </p>
      </div>
    </div>
  );
};

export default LoginPage;
