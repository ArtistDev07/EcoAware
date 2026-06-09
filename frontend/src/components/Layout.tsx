import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const Layout: React.FC = () => {
  const { token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">C</div>
            <Link to="/" className="text-xl font-bold text-gray-900">EcoAware</Link>
          </div>
          
          <nav className="flex gap-4">
            {token ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-[var(--color-primary)] font-medium">Dashboard</Link>
                <Link to="/assessment" className="text-gray-600 hover:text-[var(--color-primary)] font-medium">Assess</Link>
                <Link to="/analytics" className="text-gray-600 hover:text-[var(--color-primary)] font-medium">Analytics</Link>
                <Link to="/gamification" className="text-gray-600 hover:text-[var(--color-primary)] font-medium flex items-center gap-1"><span className="text-yellow-500">🏆</span> Journey</Link>
                <Link to="/chat" className="text-gray-600 hover:text-[var(--color-primary)] font-medium flex items-center gap-1"><span className="text-purple-500">✨</span> AI Chat</Link>
                <Link to="/profile" className="text-gray-600 hover:text-[var(--color-primary)] font-medium">Profile</Link>
                <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 font-medium">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-[var(--color-primary)] font-medium">Login</Link>
                <Link to="/register" className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition">Get Started</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Carbon Footprint Awareness Platform. All rights reserved.</p>
      </footer>
    </div>
  );
};
