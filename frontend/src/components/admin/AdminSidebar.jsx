import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiBarChart2,
  FiFolder,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiSettings,
  FiLogOut,
  FiGrid,
} from 'react-icons/fi';
import { AdminAuthContext } from '../../contexts/AdminAuthContext';
import Logo from '../Logo';

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AdminAuthContext);

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: FiBarChart2 },
    { name: 'Pending Projects', path: '/admin/pending', icon: FiClock },
    { name: 'Approved Projects', path: '/admin/approved', icon: FiCheckCircle },
    { name: 'Rejected Projects', path: '/admin/rejected', icon: FiXCircle },
    { name: 'All Projects', path: '/admin/projects', icon: FiFolder },
    { name: 'Analytics', path: '/admin/analytics', icon: FiBarChart2 },
    { name: 'Manage Files', path: '/admin/files', icon: FiGrid },
    { name: 'Settings', path: '/admin/settings', icon: FiSettings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="w-64 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 flex flex-col h-screen">
      <div className="p-6 border-b border-gray-200 dark:border-dark-700">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-100 dark:bg-dark-700 text-primary-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-dark-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
        >
          <FiLogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
