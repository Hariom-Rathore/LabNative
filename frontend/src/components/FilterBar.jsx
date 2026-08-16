import React from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiX } from 'react-icons/fi';

const FilterBar = ({
  categories = [],
  departments = [],
  selectedCategory,
  selectedDepartment,
  onFilterChange,
  onClear,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleCategory = (slug) => {
    onFilterChange({
      ...(selectedCategory === slug ? {} : { category: slug }),
    });
  };

  const handleDepartment = (dept) => {
    onFilterChange({
      ...(selectedDepartment === dept ? {} : { department: dept }),
    });
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Filter Projects
        </h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300"
        >
          <FiFilter />
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="lg:flex lg:items-center lg:gap-6 lg:space-y-0 space-y-4 overflow-hidden"
      >
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onFilterChange({})}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              !selectedCategory && !selectedDepartment
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => handleCategory(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {selectedCategory || selectedDepartment ? (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600"
          >
            <FiX /> Clear filters
          </button>
        ) : null}
      </motion.div>
    </div>
  );
};

export default FilterBar;
