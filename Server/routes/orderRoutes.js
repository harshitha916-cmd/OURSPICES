const express = require('express');
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { validateOrder } = require('../middleware/validate');

const router = express.Router();

router.post('/', protect, validateOrder, createOrder);
router.get('/my-orders', protect, getMyOrders);

module.exports = router;
