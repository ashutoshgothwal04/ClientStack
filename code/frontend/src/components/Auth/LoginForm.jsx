import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogIn, Mail, Lock } from 'lucide-react';

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: 'user@propease.com',
    password: 'password123',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="card">
        <div className="text-center mb-8">
          <LogIn className="w-12 h-12 mx-auto mb-4" style={{ color: 'hsl(var(--color-primary))' }} />
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p style={{ color: 'hsl(var(--color-neutral-500))' }}>Sign in to access PROPEASE</p>
        </div>

        {error && (
          <div
            className="mb-4 p-4 rounded"
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: 'hsl(var(--color-error))',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block font-medium mb-2">Email Address</label>
            <div className="flex items-center border border-gray-300 rounded px-3 py-2">
              <Mail className="w-5 h-5 mr-2" style={{ color: 'hsl(var(--color-neutral-400))' }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="flex-1 bg-transparent border-0 focus:outline-none"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-medium mb-2">Password</label>
            <div className="flex items-center border border-gray-300 rounded px-3 py-2">
              <Lock className="w-5 h-5 mr-2" style={{ color: 'hsl(var(--color-neutral-400))' }} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="flex-1 bg-transparent border-0 focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary font-semibold"
            style={{
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-6" style={{ color: 'hsl(var(--color-neutral-500))' }}>
          Don't have an account?{' '}
          <Link
            to="/register"
            style={{ color: 'hsl(var(--color-primary))' }}
            className="font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
