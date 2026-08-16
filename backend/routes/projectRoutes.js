const express = require('express');
const { body } = require('express-validator');
const {
  getProjects,
  getProjectById,
  createProject,
  uploadProjectFiles,
  incrementDownload,
  getFeaturedProjects,
  getLatestProjects,
  getPopularProjects,
  getTopDownloaded,
  getProjectStats,
} = require('../controllers/projectController');
const { validationResultHandler } = require('../middleware/validate');

const router = express.Router();

router.route('/').get(getProjects).post(
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('studentName').notEmpty().withMessage('Student name is required'),
    body('enrollmentNumber').notEmpty().withMessage('Enrollment number is required'),
    body('department').notEmpty().withMessage('Department is required'),
    body('semester').notEmpty().withMessage('Semester is required'),
    body('academicYear').notEmpty().withMessage('Academic year is required'),
    body('guideName').notEmpty().withMessage('Guide name is required'),
    body('description').notEmpty().withMessage('Description is required'),
  ],
  validationResultHandler,
  createProject
);

router.get('/featured', getFeaturedProjects);
router.get('/latest', getLatestProjects);
router.get('/popular', getPopularProjects);
router.get('/top-downloaded', getTopDownloaded);
router.get('/stats', getProjectStats);
router.post('/upload', uploadProjectFiles);
router.route('/:id').get(getProjectById);
router.put('/:id/download', incrementDownload);

module.exports = router;
