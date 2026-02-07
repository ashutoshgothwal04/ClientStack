import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserPlus, Mail, Lock, User, Home } from 'lucide-react';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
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
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="card">
        <div className="text-center mb-8">
          <UserPlus className="w-12 h-12 mx-auto mb-4" style={{ color: 'hsl(var(--color-primary))' }} />
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p style={{ color: 'hsl(var(--color-neutral-500))' }}>Join PROPEASE today</p>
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
            <label className="block font-medium mb-2">Full Name</label>
            <div className="flex items-center border border-gray-300 rounded px-3 py-2">
              <User className="w-5 h-5 mr-2" style={{ color: 'hsl(var(--color-neutral-400))' }} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="flex-1 bg-transparent border-0 focus:outline-none"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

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

          <div className="mb-4">
            <label className="block font-medium mb-2">Choose Your Role</label>
            <div className="flex gap-4 mb-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === 'user'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  Tenant
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="owner"
                  checked={formData.role === 'owner'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span className="flex items-center gap-1">
                  <Home className="w-4 h-4" />
                  Property Owner
                </span>
              </label>
            </div>
          </div>

          <div className="mb-4">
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

          <div className="mb-6">
            <label className="block font-medium mb-2">Confirm Password</label>
            <div className="flex items-center border border-gray-300 rounded px-3 py-2">
              <Lock className="w-5 h-5 mr-2" style={{ color: 'hsl(var(--color-neutral-400))' }} />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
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
            style={{ opacity: loading ? 0.6 : 1 }}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-6" style={{ color: 'hsl(var(--color-neutral-500))' }}>
          Already have an account?{' '}
          <Link
            to="/login"
            style={{ color: 'hsl(var(--color-primary))' }}
            className="font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
