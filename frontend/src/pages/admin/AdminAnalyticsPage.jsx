import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiCalendar, FiFolder, FiDownload, FiEye } from 'react-icons/fi';
import { adminAPI, handleApiError } from '../../services/api';
import { toast } from 'react-hot-toast';

const AdminAnalyticsPage = () => {
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const endDate = new Date();
      let startDate;
      if (timeRange === '7d') {
        startDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      } else if (timeRange === '30d') {
        startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      } else if (timeRange === '90d') {
        startDate = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      } else {
        startDate = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
      }

      const { data } = await adminAPI.getAnalytics({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      });
      setAnalytics(data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Analytics
        </h1>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card p-6 animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/3 mb-2"></div>
            <div className="h-6 bg-gray-200 dark:bg-dark-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
          Analytics Dashboard
        </h1>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 text-sm"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="1y">Last Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          className="card p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-12 h-12 mx-auto bg-primary-100 dark:bg-dark-700 rounded-xl flex items-center justify-center mb-3">
            <FiFolder className="w-6 h-6 text-primary-600 dark:text-secondary-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {analytics.reduce((sum, a) => sum + (a.totalProjects || 0), 0)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Projects</div>
        </motion.div>

        <motion.div
          className="card p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-12 h-12 mx-auto bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-3">
            <FiBarChart2 className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {analytics.reduce((sum, a) => sum + (a.approvedProjects || 0), 0)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Approved Projects</div>
        </motion.div>

        <motion.div
          className="card p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
            <FiEye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {analytics.reduce((sum, a) => sum + (a.totalViews || 0), 0)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Views</div>
        </motion.div>

        <motion.div
          className="card p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-12 h-12 mx-auto bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-3">
            <FiDownload className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {analytics.reduce((sum, a) => sum + (a.totalDownloads || 0), 0)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Downloads</div>
        </motion.div>
      </div>

      <motion.div
        className="card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Activity Timeline
        </h2>

        {analytics.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              No analytics data available for this period
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {analytics.slice(0, 10).map((record) => (
              <div
                key={record._id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-800 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <FiCalendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">
                    {new Date(record.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{record.newSubmissions} new</span>
                  <span>{record.approvedProjects} approved</span>
                  <span>{record.pendingProjects} pending</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminAnalyticsPage;
