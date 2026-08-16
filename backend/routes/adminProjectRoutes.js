const express = require('express');
const {
  getDashboardStats,
  getPendingProjects,
  getApprovedProjects,
  getRejectedProjects,
  approveProject,
  rejectProject,
  editProject,
  deleteProject,
  getAnalytics,
  manageFiles,
} = require('../controllers/adminProjectController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/dashboard').get(protect, getDashboardStats);
router.route('/projects/pending').get(protect, getPendingProjects);
router.route('/projects/approved').get(protect, getApprovedProjects);
router.route('/projects/rejected').get(protect, getRejectedProjects);
router.route('/projects/:id/approve').put(protect, approveProject);
router.route('/projects/:id/reject').put(protect, rejectProject);
router.route('/projects/:id').put(protect, editProject).delete(protect, deleteProject);
router.route('/analytics').get(protect, getAnalytics);
router.route('/files').get(protect, manageFiles);

module.exports = router;
