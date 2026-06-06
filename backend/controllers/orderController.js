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
            user: req.user.id, // Populated via authentication verification middleware later 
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
 
module.exports = { addOrderItems };