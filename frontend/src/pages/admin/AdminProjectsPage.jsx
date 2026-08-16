import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit3, FiTrash2, FiCheck, FiX, FiSearch } from 'react-icons/fi';
import { adminAPI, projectsAPI, handleApiError } from '../../services/api';
import { toast } from 'react-hot-toast';
import ProjectCardSkeleton from '../../components/ProjectCardSkeleton';

const AdminProjectsPage = ({ status = 'all' }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchProjects = async () => {
    setLoading(true);
    try {
      let data;
      if (status === 'pending') {
        const res = await adminAPI.getPending();
        data = res.data;
      } else if (status === 'approved') {
        const res = await adminAPI.getApproved();
        data = res.data;
      } else if (status === 'rejected') {
        const res = await adminAPI.getRejected();
        data = res.data;
      } else {
        const res = await projectsAPI.getAll({ status: 'approved' });
        data = res.data.projects;
      }
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [status]);

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.studentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveProject(id);
      setProjects((prev) =>
        prev.map((p) => (p._id === id ? { ...p, status: 'approved' } : p))
      );
      toast.success('Project approved');
    } catch (err) {
      toast.error('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectProject(id, 'Inappropriate content');
      setProjects((prev) =>
        prev.map((p) => (p._id === id ? { ...p, status: 'rejected' } : p))
      );
      toast.success('Project rejected');
    } catch (err) {
      toast.error('Failed to reject');
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setEditData({
      title: project.title,
      department: project.department,
      academicYear: project.academicYear,
      guideName: project.guideName,
      description: project.description,
      github: project.github,
      video: project.video,
      projectStatus: project.projectStatus || 'in-progress',
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id) => {
    try {
      await adminAPI.editProject(id, editData);
      setProjects((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, ...editData } : p
        )
      );
      toast.success('Project updated');
      setEditingId(null);
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await adminAPI.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      toast.success('Project deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const statusBadgeColor = {
    pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    approved: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    rejected: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white capitalize">
          {status === 'all' ? 'All Projects' : `${status} Projects`}
        </h1>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-16 card">
          <p className="text-gray-500 dark:text-gray-400">No projects found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <div
              key={project._id}
              className={`card p-4 ${
                project.status === 'pending'
                  ? 'border-l-4 border-amber-500'
                  : project.status === 'approved'
                  ? 'border-l-4 border-green-500'
                  : 'border-l-4 border-red-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-200 to-secondary-200 dark:from-dark-700 dark:to-dark-700 rounded-lg flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-700 dark:text-secondary-400">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {editingId === project._id ? (
                        <input
                          type="text"
                          name="title"
                          value={editData.title || ''}
                          onChange={handleInputChange}
                          className="px-2 py-1 text-sm rounded border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800"
                        />
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {project.studentName} • {project.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadgeColor[project.status]}`}
                  >
                    {project.status}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      project.projectStatus === 'completed'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {project.projectStatus === 'completed' ? 'Completed' : 'In Progress'}
                  </span>

                  {editingId === project._id ? (
                    <>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            setEditData((prev) => ({
                              ...prev,
                              projectStatus: 'in-progress',
                            }))
                          }
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                            editData.projectStatus === 'in-progress'
                              ? 'bg-amber-500 text-white'
                              : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300'
                          }`}
                          title="Mark as In Progress"
                        >
                          In Progress
                        </button>
                        <button
                          onClick={() =>
                            setEditData((prev) => ({
                              ...prev,
                              projectStatus: 'completed',
                            }))
                          }
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                            editData.projectStatus === 'completed'
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300'
                          }`}
                          title="Mark as Completed"
                        >
                          Completed
                        </button>
                      </div>
                      <button
                        onClick={() => handleSave(project._id)}
                        className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg"
                        title="Save"
                      >
                        <FiCheck className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
                        title="Cancel"
                      >
                        <FiX className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                        title="Edit"
                      >
                        <FiEdit3 className="w-4 h-4" />
                      </button>
                      {project.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(project._id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg"
                            title="Approve"
                          >
                            <FiCheck className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleReject(project._id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                            title="Reject"
                          >
                            <FiX className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(project._id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                        title="Delete"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProjectsPage;
