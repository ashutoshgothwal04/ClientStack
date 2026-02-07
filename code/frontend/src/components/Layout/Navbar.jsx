import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Menu, X, LogOut, User, MessageSquare, Bookmark } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-2xl">
            <Home className="w-8 h-8" style={{ color: 'hsl(var(--color-primary))' }} />
            <span style={{ color: 'hsl(var(--color-primary))' }}>PROPEASE</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                <Link
                  to="/properties"
                  style={{ color: 'hsl(var(--color-neutral-600))' }}
                  className="hover:font-semibold"
                >
                  Browse
                </Link>
                {user.role === 'owner' && (
                  <Link
                    to="/owner-dashboard"
                    style={{ color: 'hsl(var(--color-neutral-600))' }}
                    className="hover:font-semibold"
                  >
                    My Properties
                  </Link>
                )}
                {user.role === 'user' && (
                  <>
                    <Link
                      to="/bookings"
                      style={{ color: 'hsl(var(--color-neutral-600))' }}
                      className="hover:font-semibold"
                    >
                      My Bookings
                    </Link>
                    <Link
                      to="/bookmarks"
                      style={{ color: 'hsl(var(--color-neutral-600))' }}
                      className="hover:font-semibold"
                    >
                      Saved
                    </Link>
                  </>
                )}
                <Link
                  to="/messages"
                  style={{ color: 'hsl(var(--color-neutral-600))' }}
                  className="hover:font-semibold"
                >
                  <MessageSquare className="w-5 h-5" />
                </Link>
                <div className="flex items-center gap-3">
                  <span style={{ color: 'hsl(var(--color-neutral-700))' }}>{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-primary">
                  Login
                </Link>
                <Link to="/register" className="btn-secondary">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: 'hsl(var(--color-primary))' }}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {user ? (
              <>
                <Link
                  to="/properties"
                  className="block py-2"
                  style={{ color: 'hsl(var(--color-neutral-600))' }}
                >
                  Browse
                </Link>
                {user.role === 'owner' && (
                  <Link
                    to="/owner-dashboard"
                    className="block py-2"
                    style={{ color: 'hsl(var(--color-neutral-600))' }}
                  >
                    My Properties
                  </Link>
                )}
                {user.role === 'user' && (
                  <>
                    <Link
                      to="/bookings"
                      className="block py-2"
                      style={{ color: 'hsl(var(--color-neutral-600))' }}
                    >
                      My Bookings
                    </Link>
                    <Link
                      to="/bookmarks"
                      className="block py-2"
                      style={{ color: 'hsl(var(--color-neutral-600))' }}
                    >
                      Saved
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 btn-secondary mt-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 btn-primary mb-2">
                  Login
                </Link>
                <Link to="/register" className="block py-2 btn-secondary">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
