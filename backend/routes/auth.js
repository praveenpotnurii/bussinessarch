const express = require('express');
const router = express.Router();
const { register, login, logout, getMe } = require('../controllers/authController');
const { googleSignIn } = require('../controllers/googleAuthController');
const { protect } = require('../middleware/auth');
const { validate } = require('../utils/validation');

// Public routes
router.post('/register', validate('register'), register);
router.post('/login', validate('login'), login);
router.post('/google', googleSignIn);

// Protected routes
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
