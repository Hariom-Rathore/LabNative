import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import { AdminAuthContext } from '../../contexts/AdminAuthContext';
import DarkModeToggle from '../DarkModeToggle';

const AdminHeader = () => {
  const navigate = useNavigate();
  const { adminInfo, logout } = useContext(AdminAuthContext);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <header className="bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 h-16 flex items-center justify-end px-6">
      <div className="flex items-center gap-4">
        <DarkModeToggle />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full flex items-center justify-center">
            <FiUser className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {adminInfo?.username || 'Admin'}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleLogout}
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          title="Logout"
        >
          <FiLogOut className="w-5 h-5" />
        </motion.button>
      </div>
    </header>
  );
};

export default AdminHeader;
