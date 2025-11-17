const { db } = require('../config/firebase');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
exports.getAllServices = async (req, res) => {
  try {
    const { categoryId, status = 'active' } = req.query;

    let query = db.collection('services');

    // Filter by category if provided
    if (categoryId) {
      query = query.where('categoryId', '==', categoryId);
    }

    // Filter by status
    if (status) {
      query = query.where('status', '==', status);
    }

    const snapshot = await query.get();

    const services = [];
    snapshot.forEach(doc => {
      services.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching services'
    });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
exports.getService = async (req, res) => {
  try {
    const { id } = req.params;

    const doc = await db.collection('services').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: doc.id,
        ...doc.data()
      }
    });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching service'
    });
  }
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
exports.getAllCategories = async (req, res) => {
  try {
    const snapshot = await db.collection('categories')
      .where('status', '==', 'active')
      .orderBy('order')
      .get();

    const categories = [];
    snapshot.forEach(doc => {
      categories.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching categories'
    });
  }
};

// @desc    Get services by category (grouped)
// @route   GET /api/services/grouped
// @access  Public
exports.getServicesGrouped = async (req, res) => {
  try {
    // Get all categories
    const categoriesSnapshot = await db.collection('categories')
      .where('status', '==', 'active')
      .orderBy('order')
      .get();

    const result = [];

    // For each category, get its services
    for (const categoryDoc of categoriesSnapshot.docs) {
      const category = {
        id: categoryDoc.id,
        ...categoryDoc.data(),
        services: []
      };

      const servicesSnapshot = await db.collection('services')
        .where('categoryId', '==', categoryDoc.id)
        .where('status', '==', 'active')
        .get();

      servicesSnapshot.forEach(serviceDoc => {
        category.services.push({
          id: serviceDoc.id,
          ...serviceDoc.data()
        });
      });

      result.push(category);
    }

    res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (error) {
    console.error('Get grouped services error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching grouped services'
    });
  }
};
