const express = require('express'); 
const router = express.Router(); 
const { getProducts, getProductById } = require('../controllers/productController'); 
const { protect, admin } = require('../middleware/authMiddleware'); 
const Product = require('../models/Product'); 

// Public Catalog Routes
router.get('/', getProducts); 
router.get('/:id', getProductById); 
 
// Admin Protected CRUD Endpoints  
router.post('/', protect, admin, async (req, res) => { 
    try { 
        const { title, description, price, imageUrls, category, stock } = req.body; 
        const newProduct = new Product({ title, description, price, imageUrls, category, stock }); 
        const savedProduct = await newProduct.save(); 
        res.status(201).json(savedProduct); 
    } catch (error) { 
        res.status(500).json({ message: "Failed to inject product creation profile", error: error.message }); 
    } 
}); 
 
router.delete('/:id', protect, admin, async (req, res) => { 
    try { 
        const product = await Product.findById(req.params.id); 
        if (!product) return res.status(404).json({ message: "Target product record not found" }); 
         
        await product.deleteOne(); 
        res.status(200).json({ message: "Product deleted safely from database logs" }); 
    } catch (error) { 
        res.status(500).json({ message: "Deletion routine failure", error: error.message }); 
    } 
}); 
 
module.exports = router;
