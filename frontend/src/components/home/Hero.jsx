import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiSearch, FiFolder, FiUsers } from 'react-icons/fi';
import DarkModeToggle from '../DarkModeToggle';

const Hero = ({ stats }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Digital Laboratory{' '}
              <span className="text-primary-600 dark:text-secondary-400">
                Project Repository
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Explore, learn, and get inspired by student projects from various departments.
              Discover innovative solutions and build upon previous work.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <FiFolder className="w-5 h-5" />
                  Explore Projects
                </motion.button>
              </Link>
              <Link to="/submit">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 border-2 border-primary-600 dark:border-secondary-400 text-primary-600 dark:text-secondary-400 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:bg-primary-50 dark:hover:bg-dark-800"
                >
                  <FiUsers className="w-5 h-5" />
                  Submit Project
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-200 via-primary-100 to-secondary-200 dark:from-dark-700 dark:via-dark-800 dark:to-dark-700 rounded-3xl shadow-2xl p-8 overflow-hidden">
                <div className="space-y-4">
                  <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-3">
                      <FiSearch className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search projects, technologies, students..."
                        className="flex-1 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none"
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow-sm">
                      <div className="w-full h-16 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-dark-700 dark:to-dark-800 rounded-lg animate-pulse"></div>
                      <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-3/4 mt-2"></div>
                    </div>
                    <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow-sm">
                      <div className="w-full h-16 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-dark-700 dark:to-dark-800 rounded-lg animate-pulse"></div>
                      <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-3/4 mt-2"></div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-300 to-secondary-300 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-1/2 mb-1"></div>
                        <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute -bottom-8 -left-8 bg-white dark:bg-dark-800 rounded-2xl shadow-card p-6 min-w-[200px] hidden sm:block"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-dark-700 rounded-lg flex items-center justify-center">
                    <FiFolder className="w-5 h-5 text-primary-600 dark:text-secondary-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalProjects}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Total Projects</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-100 to-transparent dark:from-dark-800 dark:to-transparent rounded-full filter blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-secondary-100 to-transparent dark:from-dark-800 dark:to-transparent rounded-full filter blur-3xl opacity-30 -z-10"></div>
    </section>
  );
};

export default Hero;
