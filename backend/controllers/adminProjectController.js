const Project = require('../models/Project');
const Analytics = require('../models/Analytics');
const { asyncHandler } = require('../middleware/asyncHandler');
const cloudinary = require('../config/cloudinary').cloudinary;

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const totalProjects = await Project.countDocuments();
  const pendingProjects = await Project.countDocuments({ status: 'pending' });
  const approvedProjects = await Project.countDocuments({ status: 'approved' });
  const rejectedProjects = await Project.countDocuments({ status: 'rejected' });

  const totalViews = await Project.aggregate([
    { $group: { _id: null, total: { $sum: '$views' } } },
  ]);

  const totalDownloads = await Project.aggregate([
    { $group: { _id: null, total: { $sum: '$downloads' } } },
  ]);

  const recentProjects = await Project.find({ status: 'pending' })
    .sort('-createdAt')
    .limit(10)
    .populate('category', 'name');

  res.json({
    totalProjects,
    pendingProjects,
    approvedProjects,
    rejectedProjects,
    totalViews: totalViews[0]?.total || 0,
    totalDownloads: totalDownloads[0]?.total || 0,
    recentSubmissions: recentProjects,
  });
});

// @desc    Get all pending projects
// @route   GET /api/admin/projects/pending
// @access  Private/Admin
exports.getPendingProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'pending' })
    .sort('-createdAt')
    .populate('category', 'name');
  res.json(projects);
});

// @desc    Get approved projects (admin view)
// @route   GET /api/admin/projects/approved
// @access  Private/Admin
exports.getApprovedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'approved' })
    .sort('-createdAt')
    .populate('category', 'name');
  res.json(projects);
});

// @desc    Get rejected projects
// @route   GET /api/admin/projects/rejected
// @access  Private/Admin
exports.getRejectedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'rejected' })
    .sort('-createdAt')
    .populate('category', 'name');
  res.json(projects);
});

// @desc    Approve project
// @route   PUT /api/admin/projects/:id/approve
// @access  Private/Admin
exports.approveProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    project.status = 'approved';
    await project.save();
    res.json({ message: 'Project approved', project });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Reject project
// @route   PUT /api/admin/projects/:id/reject
// @access  Private/Admin
exports.rejectProject = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  const project = await Project.findById(req.params.id);

  if (project) {
    project.status = 'rejected';
    project.rejectionReason = reason;
    await project.save();
    res.json({ message: 'Project rejected', project });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Edit project
// @route   PUT /api/admin/projects/:id
// @access  Private/Admin
exports.editProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    project.title = req.body.title || project.title;
    project.technologies = req.body.technologies || project.technologies;
    project.description = req.body.description || project.description;
    project.category = req.body.category || project.category;
    project.department = req.body.department || project.department;
    project.academicYear = req.body.academicYear || project.academicYear;
    project.components = req.body.components || project.components;
    project.workingPrinciple = req.body.workingPrinciple || project.workingPrinciple;
    project.applications = req.body.applications || project.applications;
    project.futureScope = req.body.futureScope || project.futureScope;
    project.objective = req.body.objective || project.objective;
    project.problemStatement = req.body.problemStatement || project.problemStatement;
    project.github = req.body.github || project.github;
    project.video = req.body.video || project.video;
    if (['in-progress', 'completed'].includes(req.body.projectStatus)) {
      project.projectStatus = req.body.projectStatus;
    }

    if (req.body.images) {
      project.images = req.body.images;
    }

    await project.save();
    res.json({ message: 'Project updated', project });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Delete project
// @route   DELETE /api/admin/projects/:id
// @access  Private/Admin
exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    if (project.images && project.images.length > 0) {
      project.images.forEach(async (img) => {
        const parts = img.split('/');
        const filename = parts[parts.length - 1];
        const publicId = filename.split('.')[0];
        try {
          await cloudinary.uploader.destroy(publicId);
        } catch (e) {}
      });
    }

    if (project.circuitDiagram) {
      try {
        const parts = project.circuitDiagram.split('/');
        const filename = parts[parts.length - 1];
        const publicId = filename.split('.')[0];
        await cloudinary.uploader.destroy(publicId);
      } catch (e) {}
    }

    await project.deleteOne();
    res.json({ message: 'Project deleted' });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Get analytics data
// @route   GET /api/admin/analytics
// @access  Private/Admin
exports.getAnalytics = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const end = endDate ? new Date(endDate) : new Date();

  const data = await Analytics.find({
    date: { $gte: start, $lte: end },
  }).sort('date');

  res.json(data);
});

// @desc    Manage files - get all file info
// @route   GET /api/admin/files
// @access  Private/Admin
exports.manageFiles = asyncHandler(async (req, res) => {
  const projects = await Project.find({}, 'title images circuitDiagram pdf ppt zip github video').select('-_id');
  res.json(projects);
});
