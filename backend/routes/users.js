const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { validate } = require('../utils/validation');

// All routes are protected (require authentication)
router.use(protect);

router.route('/profile')
  .get(getProfile)
  .put(validate('updateProfile'), updateProfile);

router.put('/password', changePassword);
router.delete('/account', deleteAccount);

module.exports = router;
