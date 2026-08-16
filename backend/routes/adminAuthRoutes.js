const express = require('express');
const {
  authAdmin,
  registerAdmin,
  getAdminProfile,
  updatePassword,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { body } = require('express-validator');
const { validationResultHandler } = require('../middleware/validate');

const router = express.Router();

router
  .route('/login')
  .post(
    [
      body('username').notEmpty().withMessage('Username is required'),
      body('password').notEmpty().withMessage('Password is required'),
    ],
    validationResultHandler,
    authAdmin
  );

router
  .route('/register')
  .post(
    [
      body('username').notEmpty().withMessage('Username is required'),
      body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    validationResultHandler,
    registerAdmin
  );

router.route('/profile').get(protect, getAdminProfile);
router.route('/password').put(protect, updatePassword);

module.exports = router;
