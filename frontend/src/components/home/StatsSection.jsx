import React from 'react';
import { motion } from 'framer-motion';
import { FiFolder } from 'react-icons/fi';

const StatsSection = ({ stats }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex justify-center"
    >
      <motion.div
        className="card p-8 text-center min-w-[220px]"
        whileHover={{ y: -5 }}
      >
        <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-4">
          <FiFolder className="w-7 h-7 text-white" />
        </div>
        <div className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
          {stats.totalProjects}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">Total Projects</div>
      </motion.div>
    </motion.section>
  );
};

export default StatsSection;
