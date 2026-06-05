const Product = require('../models/Product'); 
 
// 1. GET ALL PRODUCTS (With Search and Filtering Features) 
const getProducts = async (req, res) => { 
    try { 
        const { search, category } = req.query; 
        let queryObject = {}; 
 
        // If a category filter is selected, add it to the search criteria 
        if (category && category !== 'All') { 
            queryObject.category = category; 
        } 
 
        // If a search keyword is typed, look it up in the title or description (case-insensitive) 
        if (search) { 
            queryObject.$or = [ 
                { title: { $regex: search, $options: 'i' } }, 
                { description: { $regex: search, $options: 'i' } } 
            ]; 
        } 
 
        const products = await Product.find(queryObject); 
        res.status(200).json(products); 
    } catch (error) { 
        res.status(500).json({ message: "Server Error: Fetching products failed", error: error.message }); 
    } 
}; 
 
// 2. GET SINGLE PRODUCT DETAILS 
const getProductById = async (req, res) => { 
    try { 
        const product = await Product.findById(req.params.id); 
        if (!product) return res.status(404).json({ message: "Product not found" }); 
        res.status(200).json(product); 
    } catch (error) { 
        res.status(500).json({ message: "Server Error", error: error.message 
}); 
    } 
}; 
 
module.exports = { getProducts, getProductById };