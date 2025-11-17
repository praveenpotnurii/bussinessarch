const express = require('express');
const router = express.Router();
const {
  getRazorpayKey,
  createOrder,
  verifyPayment,
  getPaymentHistory,
  getPayment,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/key', getRazorpayKey);

// Protected routes
router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/history', protect, getPaymentHistory);
router.get('/:id', protect, getPayment);

module.exports = router;
