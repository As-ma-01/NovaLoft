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

// GET: Fetch all orders for the currently authenticated user
router.get('/my-orders', protect, async (req, res) => {
  try {
    // INTEGRATION FIX: Queries using 'user' field to match your Order.js schema precisely
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve user orders" });
  }
});

// DELETE: Cancel/Delete order (Accessible by order owner OR an admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // INTEGRATION FIX: Verifies permission checks using order.user against your schema rules
    if (order.user.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order successfully deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error deleting order" });
  }
});

module.exports = router;