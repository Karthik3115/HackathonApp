import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trophy, LayoutDashboard, LogOut, LogIn, UserPlus, Award, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
          <Trophy className="text-blue-600" />
          HackHearth
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Hackathons</Link>
          {user ? (
            <>
              <Link to="/profile" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors">
                <UserPlus size={18} />
                Profile
              </Link>
              {user.role === 'Judge' && (
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors">
                  <Award size={18} />
                  Judge Portal
                </Link>
              )}
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors">
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
              <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
                <span className="text-sm font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                  {user.role}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors"
              >
                <LogIn size={18} />
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center gap-1 shadow-sm"
              >
                <UserPlus size={18} />
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
