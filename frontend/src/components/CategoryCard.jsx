import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category, index = 0 }) => {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        delay: index * 0.05,
      },
    },
  };

  const colors = {
    CSE: 'from-blue-400 to-blue-600',
    ECE: 'from-green-400 to-green-600',
    EEE: 'from-orange-400 to-orange-600',
    ME: 'from-purple-400 to-purple-600',
    CE: 'from-red-400 to-red-600',
    IT: 'from-teal-400 to-teal-600',
  };

  const gradient = colors[category.color] || 'from-primary-300 to-primary-500';

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05 }}
      className="card p-6 text-center cursor-pointer group"
    >
      <Link to={`/category/${category.slug}`} className="block">
        <div
          className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow`}
        >
          <span className="text-white text-2xl">{category.icon || category.name.charAt(0)}</span>
        </div>
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1 group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-500">
          {category.projectCount || 0} Projects
        </p>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
