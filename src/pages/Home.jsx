import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">
          TaskMaster App
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Simple way to manage your tasks and stay productive.
        </p>

        {isAuthenticated ? (
          <Link
            to="/dashboard"
            className="bg-blue-500 text-white px-6 py-2 rounded"
          >
            Go to Dashboard
          </Link>
        ) : (
          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-blue-500 text-white px-6 py-2 rounded"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="border border-blue-500 text-blue-500 px-6 py-2 rounded"
            >
              Login
            </Link>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-semibold text-center mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 border rounded">
            <h3 className="font-bold mb-2">Task Management</h3>
            <p className="text-sm text-gray-600">
              Add and organize tasks easily.
            </p>
          </div>
          <div className="bg-white p-4 border rounded">
            <h3 className="font-bold mb-2">Fast</h3>
            <p className="text-sm text-gray-600">
              Works quickly and without hassle.
            </p>
          </div>
          <div className="bg-white p-4 border rounded">
            <h3 className="font-bold mb-2">Responsive</h3>
            <p className="text-sm text-gray-600">
              Works on mobile and desktop.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-500">10K+</div>
            <p className="text-sm">Users</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-500">1M+</div>
            <p className="text-sm">Tasks</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-500">99%</div>
            <p className="text-sm">Uptime</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-500">24/7</div>
            <p className="text-sm">Support</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
