const Category = require('../models/Category');
const { asyncHandler } = require('../middleware/asyncHandler');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('name');
  res.json(categories);
});

// @desc    Get category by slug
// @route   GET /api/categories/:slug
// @access  Public
exports.getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug });
  if (category) {
    res.json(category);
  } else {
    res.status(404).json({ message: 'Category not found' });
  }
});

// @desc    Create category (admin only)
// @route   POST /api/categories
// @access  Private/Admin
exports.createCategory = asyncHandler(async (req, res) => {
  const { name, slug, description, icon, color } = req.body;

  const exists = await Category.findOne({ slug });
  if (exists) {
    return res.status(400).json({ message: 'Category already exists' });
  }

  const category = await Category.create({ name, slug, description, icon, color });
  res.status(201).json(category);
});

// @desc    Update category (admin only)
// @route   PUT /api/categories/:id
// @access  Private/Admin
exports.updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (category) {
    category.name = req.body.name || category.name;
    category.slug = req.body.slug || category.slug;
    category.description = req.body.description || category.description;
    category.icon = req.body.icon || category.icon;
    category.color = req.body.color || category.color;

    await category.save();
    res.json(category);
  } else {
    res.status(404).json({ message: 'Category not found' });
  }
});

// @desc    Delete category (admin only)
// @route   DELETE /api/categories/:id
// @access  Private/Admin
exports.deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (category) {
    await category.deleteOne();
    res.json({ message: 'Category deleted' });
  } else {
    res.status(404).json({ message: 'Category not found' });
  }
});
