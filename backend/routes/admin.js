const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// All admin routes require authentication + admin privileges
router.use(protect);
router.use(adminAuth);

// Dashboard stats
router.get('/stats', adminController.getDashboardStats);

// Orders management
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:orderId', adminController.updateOrderStatus);

// Users management
router.get('/users', adminController.getAllUsers);

// Payments management
router.get('/payments', adminController.getAllPayments);

// Services management
router.get('/services', adminController.getAllServices);
router.get('/categories', adminController.getAllCategories);
router.post('/services', adminController.createService);
router.put('/services/:serviceId', adminController.updateService);
router.delete('/services/:serviceId', adminController.deleteService);

module.exports = router;
