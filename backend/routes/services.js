const express = require('express');
const router = express.Router();
const {
  getAllServices,
  getService,
  getAllCategories,
  getServicesGrouped
} = require('../controllers/serviceController');

// Service routes
router.get('/', getAllServices);
router.get('/grouped', getServicesGrouped);
router.get('/:id', getService);

// Category routes
router.get('/categories/all', getAllCategories);

module.exports = router;
