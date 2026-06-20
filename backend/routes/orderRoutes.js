const express = require('express'); 
const { addOrderItems, getAllOrders, updateOrderStatus } = require('../controllers/orderController'); 
const { protect, admin } = require('../middleware/authMiddleware'); 
const router = express.Router(); 
 
// Standard customer route to place an order
router.post('/', protect, addOrderItems); 
 
// New Secure Admin Analytics Endpoint to get all orders
router.get('/all', protect, admin, getAllOrders); 

// New Admin route to update order status (e.g., shipping/delivery updates)
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;