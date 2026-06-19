const express = require('express'); 
const router = express.Router(); 
// AT THE TOP OF THE FILE:
const { getProducts, getProductById, updateProduct } = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware'); 
const Product = require('../models/Product'); 

// ==========================================
// 1. PUBLIC CATALOG ENDPOINTS
// ==========================================

// Get all products (supports search and category/subcategory filtering)
router.get('/', getProducts);

// Get single product details by ID (must sit safely above other /:id routes if possible)
router.get('/:id', getProductById);


// Add this line alongside your other product routes
router.put('/:id', protect, admin, updateProduct);



// ==========================================
// 2. PROTECTED CUSTOMER ENDPOINTS
// ==========================================

// Log a customer review feedback table entry
router.post('/:id/reviews', protect, async (req, res) => {   
    try {     
        const { rating, comment } = req.body;     
        const product = await Product.findById(req.params.id);      
        if (!product) return res.status(404).json({ message: "Product record not found" });      
        
        const newReview = {       
            username: req.user.username,       
            rating: Number(rating),       
            comment,       
            createdAt: new Date()     
        };      
        
        product.reviews.push(newReview);     
        await product.save();      
        res.status(201).json({ message: "Review logged successfully!", reviews: product.reviews });   
    } catch (error) {     
        res.status(500).json({ message: "Review injection failure", error: error.message });   
    } 
}); 


// ==========================================
// 3. ADMIN PROTECTED CRUD ENDPOINTS  
// ==========================================

// Add a new clothing or accessory item entry to the catalog
router.post('/', protect, admin, async (req, res) => { 
    try { 
        const { title, description, price, imageUrls, category, subCategory, stock, offerPrice, sizes } = req.body; 
        
        const newProduct = new Product({ 
            title, 
            description, 
            price, 
            imageUrls, 
            category, 
            // FIXED: Removed the missing wrapper function. It now reads your explicit drop-down inputs natively!
            subCategory: subCategory || 'General', 
            stock, 
            offerPrice: offerPrice || null, 
            sizes: sizes || ['M', 'L', 'XL'] 
        }); 
        
        const savedProduct = await newProduct.save(); 
        res.status(201).json(savedProduct); 
    } catch (error) { 
        res.status(500).json({ message: "Failed to inject product creation profile", error: error.message }); 
    } 
}); 

// Delete a product listing route completely from MongoDB Atlas collections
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
