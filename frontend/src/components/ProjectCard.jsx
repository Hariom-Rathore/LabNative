import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaDownload, FaUserGraduate, FaChalkboard } from 'react-icons/fa';

const ProjectCard = ({ project, index = 0 }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -5, scale: 1.02 }}
      className="card overflow-hidden group"
    >
      <div className="relative">
        {project.images && project.images.length > 0 ? (
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-48 object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-dark-700 dark:to-dark-800 flex items-center justify-center">
            <span className="text-gray-400 dark:text-dark-400 text-sm">No Image</span>
          </div>
        )}
        {project.category && (
          <span className="absolute top-3 left-3 bg-white dark:bg-dark-800 text-primary-600 dark:text-secondary-400 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm border border-gray-100 dark:border-dark-700">
            {project.category.name}
          </span>
        )}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${
            project.projectStatus === 'completed'
              ? 'bg-green-500 text-white'
              : 'bg-amber-500 text-white'
          }`}
        >
          {project.projectStatus === 'completed' ? 'Completed' : 'In Progress'}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.technologies?.slice(0, 3).map((tech, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
          <div className="flex items-center">
            <FaUserGraduate className="mr-1.5 text-primary-500" />
            <span className="truncate">{project.studentName}</span>
          </div>
          <div className="flex items-center">
            <FaChalkboard className="mr-1.5 text-primary-500" />
            <span className="truncate">{project.department}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <FaEye className="mr-1" />
              {project.views || 0}
            </span>
            <span className="flex items-center">
              <FaDownload className="mr-1" />
              {project.downloads || 0}
            </span>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-500">
            {new Date(project.createdAt).getFullYear()}
          </span>
        </div>

        <Link
          to={`/project/${project._id}`}
          className="mt-4 block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition-all duration-300 hover:shadow-md"
        >
          Open Project
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
