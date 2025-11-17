const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrder,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { validate } = require('../utils/validation');

// All routes are protected (require authentication)
router.use(protect);

router.route('/')
  .get(getMyOrders)
  .post(validate('createOrder'), createOrder);

router.route('/:id')
  .get(getOrder)
  .put(validate('updateOrder'), updateOrder)
  .delete(deleteOrder);

module.exports = router;
