const { admin, db } = require('../config/firebase');

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const ordersSnapshot = await db.collection('orders').get();

    const orders = await Promise.all(ordersSnapshot.docs.map(async (doc) => {
      const orderData = doc.data();

      // Fetch user details
      let userData = {};
      if (orderData.userId) {
        const userDoc = await db.collection('users').doc(orderData.userId).get();
        if (userDoc.exists) {
          const user = userDoc.data();
          userData = {
            userName: user.username,
            userEmail: user.email,
          };
        }
      }

      return {
        id: doc.id,
        ...orderData,
        ...userData,
      };
    }));

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
    });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required',
      });
    }

    const validStatuses = ['pending', 'in_progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value',
      });
    }

    const updateData = {
      status,
      updatedAt: new Date().toISOString(),
    };

    if (notes !== undefined) {
      updateData.notes = notes;
    }

    await db.collection('orders').doc(orderId).update(updateData);

    res.json({
      success: true,
      message: 'Order status updated successfully',
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
    });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const usersSnapshot = await db.collection('users').get();

    const users = usersSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
    });
  }
};

// Get all payments
exports.getAllPayments = async (req, res) => {
  try {
    const paymentsSnapshot = await db.collection('payments').get();

    const payments = await Promise.all(paymentsSnapshot.docs.map(async (doc) => {
      const paymentData = doc.data();

      // Fetch user details
      let userData = {};
      if (paymentData.userId) {
        const userDoc = await db.collection('users').doc(paymentData.userId).get();
        if (userDoc.exists) {
          const user = userDoc.data();
          userData = {
            userName: user.username,
            userEmail: user.email,
          };
        }
      }

      return {
        id: doc.id,
        ...paymentData,
        ...userData,
      };
    }));

    res.json({
      success: true,
      data: payments,
    });
  } catch (error) {
    console.error('Get all payments error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payments',
    });
  }
};

// Get all services (admin view)
exports.getAllServices = async (req, res) => {
  try {
    const servicesSnapshot = await db.collection('services').get();

    const services = servicesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      success: true,
      data: services,
    });
  } catch (error) {
    console.error('Get all services error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching services',
    });
  }
};

// Get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const categoriesSnapshot = await db.collection('categories').get();

    const categories = categoriesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Get all categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
    });
  }
};

// Create service
exports.createService = async (req, res) => {
  try {
    const { name, categoryId, categoryName, price, description, benefits, documentsRequired } = req.body;

    if (!name || !categoryId || !categoryName || !price) {
      return res.status(400).json({
        success: false,
        message: 'Name, category, and price are required',
      });
    }

    const serviceData = {
      name,
      categoryId,
      categoryName,
      price: parseFloat(price),
      description: description || '',
      benefits: benefits || [],
      documentsRequired: documentsRequired || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection('services').add(serviceData);

    res.json({
      success: true,
      message: 'Service created successfully',
      data: {
        id: docRef.id,
        ...serviceData,
      },
    });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating service',
    });
  }
};

// Update service
exports.updateService = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { name, categoryId, categoryName, price, description, benefits, documentsRequired } = req.body;

    const updateData = {
      updatedAt: new Date().toISOString(),
    };

    if (name) updateData.name = name;
    if (categoryId) updateData.categoryId = categoryId;
    if (categoryName) updateData.categoryName = categoryName;
    if (price) updateData.price = parseFloat(price);
    if (description !== undefined) updateData.description = description;
    if (benefits !== undefined) updateData.benefits = benefits;
    if (documentsRequired !== undefined) updateData.documentsRequired = documentsRequired;

    await db.collection('services').doc(serviceId).update(updateData);

    res.json({
      success: true,
      message: 'Service updated successfully',
    });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating service',
    });
  }
};

// Delete service
exports.deleteService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    await db.collection('services').doc(serviceId).delete();

    res.json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting service',
    });
  }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    // Get total orders
    const ordersSnapshot = await db.collection('orders').get();
    const orders = ordersSnapshot.docs.map(doc => doc.data());

    // Get total users
    const usersSnapshot = await db.collection('users').get();

    // Get total revenue
    const paymentsSnapshot = await db.collection('payments').get();
    const payments = paymentsSnapshot.docs.map(doc => doc.data());
    const totalRevenue = payments
      .filter(payment => payment.status === 'success')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);

    // Count orders by status
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const inProgressOrders = orders.filter(order => order.status === 'in_progress').length;
    const completedOrders = orders.filter(order => order.status === 'completed').length;

    res.json({
      success: true,
      data: {
        totalOrders: orders.length,
        totalUsers: usersSnapshot.size,
        totalRevenue,
        pendingOrders,
        inProgressOrders,
        completedOrders,
      },
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats',
    });
  }
};
