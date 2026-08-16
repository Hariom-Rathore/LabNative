import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FiDownload, FiEye, FiGithub, FiVideo, FiFileText } from 'react-icons/fi';
import ProjectCard from '../components/ProjectCard';
import { projectsAPI, handleApiError } from '../services/api';
import { toast } from 'react-hot-toast';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await projectsAPI.getById(id);
        setProject(data);

        if (data.technologies && data.technologies.length > 0) {
          const tech = data.technologies[0];
          const { data: relatedData } = await projectsAPI.getAll({ search: tech });
          setRelatedProjects(
            relatedData.projects.filter((p) => p._id !== data._id).slice(0, 3)
          );
        }
      } catch (err) {
        console.error('Error fetching project:', err);
        toast.error('Failed to load project');
        navigate('/projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 dark:bg-dark-700 rounded w-3/4"></div>
          <div className="h-96 bg-gray-200 dark:bg-dark-700 rounded-2xl"></div>
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 dark:bg-dark-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Project not found
        </h2>
        <Link to="/projects" className="text-primary-600 dark:text-secondary-400">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
          <Link to="/" className="hover:text-primary-600 dark:hover:text-secondary-400">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/projects" className="hover:text-primary-600 dark:hover:text-secondary-400">
            Projects
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 dark:text-white">{project.title}</span>
        </nav>
      </motion.div>

      <motion.div
        className="card p-8 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              {project.title}
            </h1>

            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              {project.technologies?.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-primary-100 dark:bg-dark-800 text-primary-700 dark:text-secondary-400 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-500">Department</span>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {project.department}
                </p>
              </div>
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-500">Academic Year</span>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {project.academicYear}
                </p>
              </div>
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-500">Student</span>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {project.studentName}
                </p>
              </div>
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-500">Guide</span>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {project.guideName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <FiEye className="w-4 h-4" />
                {project.views} views
              </span>
              <span className="flex items-center gap-1.5">
                <FiDownload className="w-4 h-4" />
                {project.downloads} downloads
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {project.images && project.images.length > 0 ? (
              <>
                <div className="relative w-full mb-4">
                  <img
                    src={project.images[activeImage]}
                    alt={`${project.title} - ${activeImage + 1}`}
                    className="w-full h-64 object-cover rounded-xl shadow-lg"
                  />
                </div>
                {project.images.length > 1 && (
                  <div className="grid grid-cols-5 gap-2 w-full">
                    {project.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImage(index)}
                        className={`h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          activeImage === index
                            ? 'border-primary-500 dark:border-secondary-400'
                            : 'border-gray-200 dark:border-dark-700'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-64 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-dark-700 dark:to-dark-800 rounded-xl flex items-center justify-center mb-4">
                <span className="text-gray-400 dark:text-dark-400">Project Image</span>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={async () => {
                if (project.pdf) {
                  await projectsAPI.incrementDownload(project._id);
                  window.open(project.pdf, '_blank');
                }
              }}
              disabled={!project.pdf}
              className={`w-full py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                project.pdf
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white hover:from-primary-700 hover:to-secondary-600 shadow-lg'
                : 'bg-gray-300 dark:bg-dark-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              <FiDownload className="w-5 h-5" />
              Download PDF Report
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <motion.div
          className="lg:col-span-2 space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              Problem Statement
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
              {project.problemStatement || 'Not provided'}
            </p>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              Objective
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
              {project.objective || 'Not provided'}
            </p>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              Components Required
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
              {project.components || 'Not provided'}
            </p>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              Working Principle
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
              {project.workingPrinciple || 'Not provided'}
            </p>
          </div>

          {project.circuitDiagram && (
            <div className="card p-6">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
                Circuit Diagram
              </h2>
              <img
                src={project.circuitDiagram}
                alt="Circuit Diagram"
                className="w-full max-h-96 object-contain rounded-xl"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
                Applications
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.applications || 'Not provided'}
              </p>
            </div>

            <div className="card p-6">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
                Future Scope
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.futureScope || 'Not provided'}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Project Files
            </h3>
            <div className="space-y-3">
              {project.pdf && (
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl text-primary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
                >
                  <FiFileText className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">PDF Report</span>
                </a>
              )}
              {project.ppt && (
                <a
                  href={project.ppt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl text-primary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
                >
                  <FiFileText className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">PPT Presentation</span>
                </a>
              )}
              {project.zip && (
                <a
                  href={project.zip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl text-primary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
                >
                  <FiDownload className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">Source Code (ZIP)</span>
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl text-primary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
                >
                  <FiGithub className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">GitHub Repository</span>
                </a>
              )}
              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl text-primary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-all"
                >
                  <FiVideo className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">Video Demo</span>
                </a>
              )}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Project Info
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Enrollment:</span>
                <span className="text-gray-900 dark:text-gray-200 ml-2">
                  {project.enrollmentNumber}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Semester:</span>
                <span className="text-gray-900 dark:text-gray-200 ml-2">
                  {project.semester}
                </span>
              </div>
              {project.category && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Category:</span>
                  <span className="text-gray-900 dark:text-gray-200 ml-2">
                    {project.category.name}
                  </span>
                </div>
              )}
              <div>
                <span className="text-gray-500 dark:text-gray-400">Submitted:</span>
                <span className="text-gray-900 dark:text-gray-200 ml-2">
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {relatedProjects.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Related Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map((p, index) => (
              <ProjectCard key={p._id} project={p} index={index} />
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default ProjectDetailPage;
