const express = require('express');
const router = express.Router();
const { getAllCategories } = require('../controllers/serviceController');

// Get all categories
router.get('/', getAllCategories);

module.exports = router;
