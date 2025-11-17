const { db, admin } = require('../config/firebase');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const { serviceId, notes } = req.body;
    const userId = req.user.id;

    // Get service details
    const serviceDoc = await db.collection('services').doc(serviceId).get();

    if (!serviceDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    const service = serviceDoc.data();

    // Create order
    const newOrder = {
      userId,
      serviceId,
      serviceName: service.name,
      categoryName: service.categoryName,
      price: service.price,
      status: 'pending',
      orderDate: admin.firestore.FieldValue.serverTimestamp(),
      documents: [],
      notes: notes || ''
    };

    const orderRef = await db.collection('orders').add(newOrder);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: {
        id: orderRef.id,
        ...newOrder
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating order'
    });
  }
};

// @desc    Get all orders for logged in user
// @route   GET /api/orders
// @access  Private
exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    let query = db.collection('orders').where('userId', '==', userId);

    // Filter by status if provided
    if (status) {
      query = query.where('status', '==', status);
    }

    // Note: Removed orderBy to avoid needing Firestore composite index
    // Orders will be sorted client-side
    const snapshot = await query.get();

    const orders = [];
    snapshot.forEach(doc => {
      orders.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching orders'
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const doc = await db.collection('orders').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = doc.data();

    // Make sure user owns this order
    if (order.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: doc.id,
        ...order
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching order'
    });
  }
};

// @desc    Update order
// @route   PUT /api/orders/:id
// @access  Private
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { status, notes } = req.body;

    const orderRef = db.collection('orders').doc(id);
    const doc = await orderRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = doc.data();

    // Make sure user owns this order
    if (order.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order'
      });
    }

    // Prepare update data
    const updateData = {
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    if (status === 'completed') {
      updateData.completedDate = admin.firestore.FieldValue.serverTimestamp();
    }

    await orderRef.update(updateData);

    const updatedDoc = await orderRef.get();

    res.status(200).json({
      success: true,
      message: 'Order updated successfully',
      data: {
        id: updatedDoc.id,
        ...updatedDoc.data()
      }
    });
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating order'
    });
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Private
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const doc = await db.collection('orders').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = doc.data();

    // Make sure user owns this order
    if (order.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this order'
      });
    }

    await db.collection('orders').doc(id).delete();

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully'
    });
  } catch (error) {
    console.error('Delete order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting order'
    });
  }
};
