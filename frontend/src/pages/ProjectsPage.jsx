import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { FiGrid, FiList } from 'react-icons/fi';
import ProjectCard from '../components/ProjectCard';
import ProjectCardSkeleton from '../components/ProjectCardSkeleton';
import FilterBar from '../components/FilterBar';
import SearchBar from '../components/SearchBar';
import { projectsAPI, categoriesAPI, handleApiError } from '../services/api';
import { toast } from 'react-hot-toast';
import Pagination from '../components/Pagination';

const ProjectsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const statusTab = searchParams.get('projectStatus') || 'all';
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    count: 0,
  });
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await categoriesAPI.getAll();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const params = {
          page: pagination.page,
          search: searchQuery,
          ...(statusTab !== 'all' ? { projectStatus: statusTab } : {}),
          ...filters,
        };
        const { data } = await projectsAPI.getAll(params);
        setProjects(data.projects);
        setPagination({
          page: data.page,
          pages: data.pages,
          count: data.count,
        });
      } catch (err) {
        console.error('Error fetching projects:', err);
        toast.error('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [filters, searchQuery, pagination.page, statusTab]);

  const handleStatusChange = (value) => {
    if (value === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ projectStatus: value });
    }
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleClear = () => {
    setFilters({});
    setSearchQuery('');
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (pageNum) => {
    setPagination((prev) => ({ ...prev, page: pageNum }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">
          All Projects
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          Browse through our collection of student projects from various departments and fields of study.
        </p>
      </motion.div>

      <motion.div
        className="mb-6 flex flex-wrap gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
      >
        {[
          { value: 'all', label: 'All Projects' },
          { value: 'in-progress', label: 'In Progress' },
          { value: 'completed', label: 'Completed' },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => handleStatusChange(tab.value)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              statusTab === tab.value
                ? tab.value === 'completed'
                  ? 'bg-green-600 text-white shadow-md'
                  : tab.value === 'in-progress'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-primary-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      <motion.div
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search by project name, technology, department, student, or guide name..."
        />
      </motion.div>

      <motion.div
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <FilterBar
          categories={categories}
          selectedCategory={filters.category}
          selectedDepartment={filters.department}
          onFilterChange={handleFilterChange}
          onClear={handleClear}
        />
      </motion.div>

      <motion.div
        className="flex items-center justify-between mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {projects.length} of {pagination.count} projects
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-primary-100 dark:bg-dark-700 text-primary-600 dark:text-secondary-400'
                : 'bg-gray-100 dark:bg-dark-800 text-gray-500'
            }`}
          >
            <FiGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-primary-100 dark:bg-dark-700 text-primary-600 dark:text-secondary-400'
                : 'bg-gray-100 dark:bg-dark-800 text-gray-500'
            }`}
          >
            <FiList className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {loading ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {[...Array(9)].map((_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-300 dark:text-dark-600 text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No projects found</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <motion.div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project._id} project={project} index={index} />
          ))}
        </motion.div>
      )}

      <Pagination
        currentPage={pagination.page}
        totalPages={pagination.pages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default ProjectsPage;
