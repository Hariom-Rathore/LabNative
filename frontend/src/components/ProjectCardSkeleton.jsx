import React from 'react';
import { motion } from 'framer-motion';

const ProjectCardSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card p-4 animate-pulse"
    >
      <div className="h-48 bg-gray-200 dark:bg-dark-700 rounded-xl mb-4"></div>
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 dark:bg-dark-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-2/3"></div>
      </div>
    </motion.div>
  );
};

export default ProjectCardSkeleton;
