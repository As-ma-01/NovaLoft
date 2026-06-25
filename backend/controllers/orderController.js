const Order = require('../models/Order'); 

// 1. CREATE NEW SECURE ORDER ENTRY 
const addOrderItems = async (req, res) => { 
    try { 
        if (!req.user || !req.user.id) { 
            return res.status(401).json({ message: "Authentication required to place an order" }); 
        } 

        const { orderItems, shippingAddress, totalPrice, paymentId } = req.body; 

        if (!orderItems || orderItems.length === 0) { 
            return res.status(400).json({ message: "No items found in order snapshot" }); 
        } 

        // Initialize a clean document using parameters mapped from frontend request 
        const order = new Order({ 
            user: req.user.id, 
            orderItems, 
            shippingAddress, 
            totalPrice, 
            paymentResult: { 
                id: paymentId, 
                status: "COMPLETED", 
                update_time: new Date().toISOString() 
            }, 
            isPaid: true, 
            paidAt: Date.now() 
        }); 

        const createdOrder = await order.save(); 
        res.status(201).json({ message: "Order processed and logged successfully!", createdOrder }); 
    } catch (error) { 
        res.status(500).json({ message: "Order placement processing failure", error: error.message }); 
    } 
}; 

// 2. GET ALL ORDERS (ADMIN ONLY)
const getAllOrders = async (req, res) => {
    try {
        // Crucial fix: Populate the 'user' object reference field with explicit schema properties
        const orders = await Order.find({}).populate('user', 'username email isAdmin isBanned');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Failed to gather database cluster transactions", error: error.message });
    }
};

// 3. UPDATE ORDER STATUS (e.g., DELIVERED / SHIPPED)
const updateOrderStatus = async (req, res) => {
    try {
        // Find the target order by ID passed in the request URL parameters
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found in system registers" });
        }

        // Dynamically accept updates from frontend (status, delivery flags, etc.)
        order.status = req.body.status || order.status;
        
        if (req.body.status === 'Delivered') {
            order.isDelivered = true;
            order.deliveredAt = Date.now();
        }

        const updatedOrder = await order.save();
        res.status(200).json({ message: "Order status updated successfully", updatedOrder });
    } catch (error) {
        res.status(500).json({ message: "Failed to update order profile state", error: error.message });
    }
};

// Add this to orderController.js
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        await order.deleteOne();
        res.status(200).json({ message: "Order removed successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete order", error: error.message });
    }
};

// Update your module.exports
module.exports = { 
    addOrderItems, 
    getAllOrders, 
    updateOrderStatus,
    deleteOrder // Ensure this is exported
};