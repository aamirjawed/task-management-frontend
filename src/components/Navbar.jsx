import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-200 p-3">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-gray-800">
          TaskMaster
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4 items-center">
          <Link to="/" className="text-gray-700">Home</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-gray-700">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700">Login</Link>
              <Link to="/register" className="bg-blue-500 text-white px-3 py-1 rounded">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-800 text-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 space-y-2">
          <Link to="/" className="block text-gray-700" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className="block text-gray-700" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" className="block text-gray-700" onClick={() => setIsOpen(false)}>Contact</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="block text-gray-700" onClick={() => setIsOpen(false)}>Dashboard</Link>
              <p className="px-2 text-gray-600 text-sm">Welcome, {user?.name}</p>
              <button
                onClick={handleLogout}
                className="block w-full text-left bg-red-500 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-gray-700" onClick={() => setIsOpen(false)}>Login</Link>
              <Link
                to="/register"
                className="block bg-blue-500 text-white px-3 py-1 rounded"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
