const express = require('express'); 
// 1. Ensure deleteOrder is imported from your controller
const { 
    addOrderItems, 
    getAllOrders, 
    updateOrderStatus, 
    deleteOrder // Ensure this is exported from '../controllers/orderController'
} = require('../controllers/orderController'); 
const { protect, admin } = require('../middleware/authMiddleware'); 
const Order = require('../models/Order'); // Ensure Order model is imported
const router = express.Router(); 

// POST: Add new order items
router.post('/', protect, addOrderItems); 

// GET: Admin - Fetch all orders
router.get('/all', protect, admin, getAllOrders); 

// PUT: Admin - Update order status
router.put('/:id/status', protect, admin, updateOrderStatus);

// GET: User - Fetch their own orders
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve user orders" });
  }
});

// DELETE: Order - Handles both Admin force-delete and User self-cancellation
router.delete('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Permissions: Allow if user is owner OR if user is admin
    if (order.user.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order successfully deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error deleting order" });
  }
});

