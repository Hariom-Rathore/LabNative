import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiFile, FiImage, FiDownload, FiTrash2 } from 'react-icons/fi';
import { adminAPI, handleApiError } from '../../services/api';
import { toast } from 'react-hot-toast';

const AdminFilesPage = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const { data } = await adminAPI.manageFiles();
      setFiles(data);
    } catch (err) {
      console.error('Error fetching files:', err);
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
        Manage Files
      </h1>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card p-4 animate-pulse">
              <div className="h-5 bg-gray-200 dark:bg-dark-700 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="card p-8 text-center">
          <FiFile className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No files found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {files.map((file, index) => (
            <motion.div
              key={index}
              className="card p-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-dark-700 rounded-lg flex items-center justify-center">
                    <FiImage className="w-5 h-5 text-primary-600 dark:text-secondary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {file.title || `Project Files`}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {file.images && file.images.length > 0 && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {file.images.length} images
                        </span>
                      )}
                      {file.circuitDiagram && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Circuit diagram
                        </span>
                      )}
                      {file.pdf && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          PDF report
                        </span>
                      )}
                      {file.ppt && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Presentation
                        </span>
                      )}
                      {file.zip && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Source code
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {}}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Delete file"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminFilesPage;
