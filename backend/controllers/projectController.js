const Project = require('../models/Project');
const Category = require('../models/Category');
const cloudinary = require('../config/cloudinary').cloudinary;
const { asyncHandler } = require('../middleware/asyncHandler');

// @desc    Get all approved projects (public)
// @route   GET /api/projects
// @access  Public
exports.getProjects = asyncHandler(async (req, res) => {
  const pageSize = 9;
  const page = parseInt(req.query.page) || 1;

  const keyword = req.query.search
    ? {
        $or: [
          { title: { $regex: req.query.search, $options: 'i' } },
          { studentName: { $regex: req.query.search, $options: 'i' } },
          { guideName: { $regex: req.query.search, $options: 'i' } },
          { 'technologies': { $regex: req.query.search, $options: 'i' } },
          { department: { $regex: req.query.search, $options: 'i' } },
        ],
        status: 'approved',
      }
    : { status: 'approved' };

  const categoryFilter = req.query.category
    ? { category: req.query.category }
    : {};

  const departmentFilter = req.query.department
    ? { department: req.query.department }
    : {};

  const yearFilter = req.query.year ? { academicYear: req.query.year } : {};

  const projectStatusFilter = ['in-progress', 'completed'].includes(req.query.projectStatus)
    ? { projectStatus: req.query.projectStatus }
    : {};

  const totalCount = await Project.countDocuments({
    ...keyword,
    ...categoryFilter,
    ...departmentFilter,
    ...yearFilter,
    ...projectStatusFilter,
  });

  const projects = await Project.find({
    ...keyword,
    ...categoryFilter,
    ...departmentFilter,
    ...yearFilter,
    ...projectStatusFilter,
  })
    .sort('-createdAt')
    .skip(pageSize * (page - 1))
    .limit(pageSize);

  res.json({
    projects,
    page,
    pages: Math.ceil(totalCount / pageSize),
    count: totalCount,
  });
});

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Public
exports.getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    project.views += 1;
    await project.save();
    res.json(project);
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Create new project (submission)
// @route   POST /api/projects
// @access  Public
exports.createProject = asyncHandler(async (req, res) => {
  const {
    title,
    studentName,
    enrollmentNumber,
    department,
    semester,
    academicYear,
    guideName,
    description,
    problemStatement,
    objective,
    components,
    workingPrinciple,
    applications,
    futureScope,
    technologies,
    github,
    video,
    categoryId,
    projectStatus,
  } = req.body;

  const images = [];
  let circuitDiagram = null;
  let pdf = null;
  let ppt = null;
  let zip = null;

  if (req.files) {
    const imageFiles = req.files.images
      ? Array.isArray(req.files.images)
        ? req.files.images
        : [req.files.images]
      : [];

    for (const image of imageFiles) {
      const result = await cloudinary.uploader.upload(image.tempFilePath, {
        folder: 'labvault/projects',
      });
      images.push(result.secure_url);
    }

    const uploadFile = async (field, folder) => {
      if (req.files[field]) {
        const result = await cloudinary.uploader.upload(req.files[field].tempFilePath, {
          folder,
        });
        return result.secure_url;
      }
      return null;
    };

    circuitDiagram = await uploadFile('circuitDiagram', 'labvault/circuits');
    pdf = await uploadFile('pdf', 'labvault/files');
    ppt = await uploadFile('ppt', 'labvault/files');
    zip = await uploadFile('zip', 'labvault/files');
  }

  const project = await Project.create({
    title,
    studentName,
    enrollmentNumber,
    department,
    semester,
    academicYear,
    guideName,
    description,
    problemStatement,
    objective,
    components,
    workingPrinciple,
    applications,
    futureScope,
    technologies,
    github,
    video,
    images,
    circuitDiagram,
    pdf,
    ppt,
    zip,
    status: 'approved',
    category: categoryId || null,
    projectStatus: projectStatus || 'in-progress',
  });

  res.status(201).json({ message: 'Project submitted successfully', project });
});

// @desc    Upload project files
// @route   POST /api/projects/upload
// @access  Public
exports.uploadProjectFiles = asyncHandler(async (req, res) => {
  const files = [];

  if (req.files) {
    const uploadPromises = [];

    if (req.files.images && Array.isArray(req.files.images)) {
      for (const image of req.files.images) {
        const result = await cloudinary.uploader.upload(image.tempFilePath, {
          folder: 'labvault/projects',
        });
        files.push({ type: 'image', url: result.secure_url, publicId: result.public_id });
      }
    }

    if (req.files.circuitDiagram) {
      const result = await cloudinary.uploader.upload(req.files.circuitDiagram.tempFilePath, {
        folder: 'labvault/circuits',
      });
      files.push({ type: 'circuitDiagram', url: result.secure_url, publicId: result.public_id });
    }
  }

  res.json({ message: 'Files uploaded', files });
});

// @desc    Increment download count
// @route   PUT /api/projects/:id/download
// @access  Public
exports.incrementDownload = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    project.downloads += 1;
    await project.save();
    res.json({ message: 'Download counted', downloads: project.downloads });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

// @desc    Get featured projects
// @route   GET /api/projects/featured
// @access  Public
exports.getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'approved' })
    .sort('-views')
    .limit(6);
  res.json(projects);
});

// @desc    Get latest projects
// @route   GET /api/projects/latest
// @access  Public
exports.getLatestProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'approved' })
    .sort('-createdAt')
    .limit(6);
  res.json(projects);
});

// @desc    Get popular projects
// @route   GET /api/projects/popular
// @access  Public
exports.getPopularProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'approved' })
    .sort('-downloads')
    .limit(6);
  res.json(projects);
});

// @desc    Get top downloaded projects
// @route   GET /api/projects/top-downloaded
// @access  Public
exports.getTopDownloaded = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'approved' })
    .sort('-downloads')
    .limit(4);
  res.json(projects);
});

// @desc    Get statistics
// @route   GET /api/projects/stats
// @access  Public
exports.getProjectStats = asyncHandler(async (req, res) => {
  const totalProjects = await Project.countDocuments({ status: 'approved' });
  const totalCategories = await Category.countDocuments();
  const totalDownloads = await Project.aggregate([
    { $match: { status: 'approved' } },
    { $group: { _id: null, total: { $sum: '$downloads' } } },
  ]);
  const totalViews = await Project.aggregate([
    { $match: { status: 'approved' } },
    { $group: { _id: null, total: { $sum: '$views' } } },
  ]);

  const projectCountsByDepartment = await Project.aggregate([
    { $match: { status: 'approved' } },
    {
      $group: {
        _id: '$department',
        count: { $sum: 1 },
      },
    },
  ]);

  res.json({
    totalProjects,
    totalCategories,
    totalDownloads: totalDownloads[0]?.total || 0,
    totalViews: totalViews[0]?.total || 0,
    projectCountsByDepartment,
  });
});
