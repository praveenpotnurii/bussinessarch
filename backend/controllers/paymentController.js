const Razorpay = require('razorpay');
const crypto = require('crypto');
const { db } = require('../config/firebase');

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// @desc    Get Razorpay Key ID for frontend
// @route   GET /api/payment/key
// @access  Public
exports.getRazorpayKey = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error('Get Razorpay key error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', serviceId, serviceName } = req.body;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid amount',
      });
    }

    // Create Razorpay order
    const options = {
      amount: amount * 100, // Razorpay expects amount in paise (1 INR = 100 paise)
      currency: currency,
      receipt: `receipt_${Date.now()}`,
      notes: {
        serviceId: serviceId || '',
        serviceName: serviceName || '',
        userId: req.user.id,
      },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Store order in Firestore
    const orderData = {
      razorpayOrderId: razorpayOrder.id,
      userId: req.user.id,
      serviceId: serviceId || null,
      serviceName: serviceName || '',
      amount: amount,
      currency: currency,
      status: 'created',
      createdAt: new Date().toISOString(),
    };

    const orderRef = await db.collection('payments').add(orderData);

    res.status(200).json({
      success: true,
      data: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        paymentId: orderRef.id,
      },
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
    });
  }
};

// @desc    Verify Razorpay payment signature
// @route   POST /api/payment/verify
// @access  Private
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Missing payment verification parameters',
      });
    }

    // Generate signature to verify
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Payment is verified, update payment status in Firestore
      const paymentsRef = db.collection('payments');
      const snapshot = await paymentsRef
        .where('razorpayOrderId', '==', razorpay_order_id)
        .get();

      if (!snapshot.empty) {
        const paymentDoc = snapshot.docs[0];
        await paymentDoc.ref.update({
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: 'success',
          paidAt: new Date().toISOString(),
        });

        // Get payment details
        const paymentData = paymentDoc.data();

        // Create order in orders collection if serviceId exists
        if (paymentData.serviceId) {
          await db.collection('orders').add({
            userId: req.user.id,
            serviceId: paymentData.serviceId,
            serviceName: paymentData.serviceName,
            amount: paymentData.amount,
            paymentId: paymentDoc.id,
            razorpayPaymentId: razorpay_payment_id,
            status: 'in_progress',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }

        res.status(200).json({
          success: true,
          message: 'Payment verified successfully',
        });
      } else {
        res.status(404).json({
          success: false,
          message: 'Payment record not found',
        });
      }
    } else {
      // Payment verification failed
      res.status(400).json({
        success: false,
        message: 'Payment verification failed',
      });
    }
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during payment verification',
    });
  }
};

// @desc    Get payment history
// @route   GET /api/payment/history
// @access  Private
exports.getPaymentHistory = async (req, res) => {
  try {
    const paymentsRef = db.collection('payments');
    const snapshot = await paymentsRef
      .where('userId', '==', req.user.id)
      .orderBy('createdAt', 'desc')
      .get();

    const payments = [];
    snapshot.forEach((doc) => {
      payments.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment history',
    });
  }
};

// @desc    Get single payment details
// @route   GET /api/payment/:id
// @access  Private
exports.getPayment = async (req, res) => {
  try {
    const paymentDoc = await db.collection('payments').doc(req.params.id).get();

    if (!paymentDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    const payment = paymentDoc.data();

    // Check if payment belongs to user
    if (payment.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this payment',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: paymentDoc.id,
        ...payment,
      },
    });
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment details',
    });
  }
};
