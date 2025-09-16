import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-10">
      <div className="max-w-5xl mx-auto">
        {/* Logo and short text */}
        <div className="mb-6">
          <h2 className="text-xl font-bold">TaskMaster</h2>
          <p className="text-sm text-gray-300">
            A simple task manager to keep track of your work.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div>
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-1">
              <li><Link to="/" className="text-gray-300">Home</Link></li>
              <li><Link to="/about" className="text-gray-300">About</Link></li>
              <li><Link to="/contact" className="text-gray-300">Contact</Link></li>
              <li><Link to="/login" className="text-gray-300">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Support</h3>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-300">Help Center</a></li>
              <li><a href="#" className="text-gray-300">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
          <p>© 2024 TaskMaster</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
