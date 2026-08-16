const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/asyncHandler');

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
exports.authAdmin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });

  if (admin && (await admin.matchPassword(password))) {
    res.json({
      _id: admin._id,
      username: admin.username,
      token: generateToken(admin._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// @desc    Register new admin (initial setup)
// @route   POST /api/admin/register
// @access  Public (only for initial setup)
exports.registerAdmin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const exists = await Admin.findOne({ username });
  if (exists) {
    return res.status(400).json({ message: 'Admin already exists' });
  }

  const admin = await Admin.create({ username, password });
  res.status(201).json({
    _id: admin._id,
    username: admin.username,
    token: generateToken(admin._id),
  });
});

// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private/Admin
exports.getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select('-password');
  res.json(admin);
});

// @desc    Update admin password
// @route   PUT /api/admin/password
// @access  Private/Admin
exports.updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const admin = await Admin.findById(req.admin.id);

  if (admin && (await admin.matchPassword(currentPassword))) {
    admin.password = newPassword;
    await admin.save();
    res.json({ message: 'Password updated' });
  } else {
    res.status(401).json({ message: 'Current password is incorrect' });
  }
});
