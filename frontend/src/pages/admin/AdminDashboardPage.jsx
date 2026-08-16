import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiFolder, FiCheckCircle, FiXCircle, FiClock, FiEye, FiDownload } from 'react-icons/fi';
import { adminAPI, projectsAPI, handleApiError } from '../../services/api';
import { toast } from 'react-hot-toast';
import ProjectCardSkeleton from '../../components/ProjectCardSkeleton';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    pendingProjects: 0,
    approvedProjects: 0,
    rejectedProjects: 0,
    totalViews: 0,
    totalDownloads: 0,
  });
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const { data } = await adminAPI.getDashboard();
        setStats({
          totalProjects: data.totalProjects,
          pendingProjects: data.pendingProjects,
          approvedProjects: data.approvedProjects,
          rejectedProjects: data.rejectedProjects,
          totalViews: data.totalViews,
          totalDownloads: data.totalDownloads,
        });
        setRecentSubmissions(data.recentSubmissions);
      } catch (err) {
        console.error('Error fetching dashboard:', err);
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: FiFolder,
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Pending Approval',
      value: stats.pendingProjects,
      icon: FiClock,
      color: 'from-amber-400 to-amber-600',
    },
    {
      title: 'Approved',
      value: stats.approvedProjects,
      icon: FiCheckCircle,
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'Rejected',
      value: stats.rejectedProjects,
      icon: FiXCircle,
      color: 'from-red-400 to-red-600',
    },
  ];

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveProject(id);
      toast.success('Project approved!');
      setRecentSubmissions((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error('Failed to approve project');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectProject(id, 'Inappropriate content');
      toast.success('Project rejected!');
      setRecentSubmissions((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error('Failed to reject project');
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of all laboratory projects in the system
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="card p-6">
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {card.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {card.title}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {stats.totalViews}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Views</div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.totalDownloads}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Downloads</div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {stats.approvedProjects}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Published Projects</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Submissions ({stats.pendingProjects})
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : recentSubmissions.length === 0 ? (
          <div className="text-center py-16 card">
            <FiClock className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              No pending submissions at this time
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentSubmissions.map((project) => (
              <div key={project._id} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-200 to-secondary-200 dark:from-dark-700 dark:to-dark-700 rounded-lg flex-shrink-0 flex items-center justify-center">
                    <FiFolder className="w-5 h-5 text-primary-600 dark:text-secondary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {project.studentName} • {project.department}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleApprove(project._id)}
                    className="flex-1 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-xs font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(project._id)}
                    className="flex-1 py-1.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminDashboardPage;
