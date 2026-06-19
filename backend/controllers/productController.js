const Product = require('../models/Product'); 

const FOOTWEAR_KEYWORDS = ['shoe', 'shoes', 'sneaker', 'sneakers', 'sandal', 'sandals', 'loafer', 'loafers', 'boot', 'boots', 'trainer', 'trainers', 'oxford'];

const buildFootwearMatch = () => ({
    $or: [
        { subCategory: 'Footwear' },
        { title: { $regex: FOOTWEAR_KEYWORDS.join('|'), $options: 'i' } },
        { description: { $regex: FOOTWEAR_KEYWORDS.join('|'), $options: 'i' } }
    ]
});
 
// 1. GET ALL PRODUCTS (With Search, Category, and SubCategory Filtering) 
const getProducts = async (req, res) => {   
    try {     
        const { search, category, subCategory } = req.query;     
        const queryObject = {};      

        // 1. Match category with regex whitespace trimming and case-insensitivity
        if (category && category !== 'All') {       
            const trimmedCategory = category.trim();
            queryObject.category = { $regex: `^\\s*${trimmedCategory}\\s*$`, $options: 'i' };     
        }     

        // 2. Crucial Fix: Only apply subCategory filter if provided and NOT 'All'
        if (subCategory && subCategory !== 'All') { 
            const trimmedSub = subCategory.trim();
            
            if (trimmedSub.toLowerCase() === 'footwear') {
                // Incorporate your advanced footwear keyword mapping logic
                const footwearMatch = buildFootwearMatch();
                queryObject.$and = queryObject.$and || [];
                queryObject.$and.push({ $or: footwearMatch.$or });
            } else {
                // Secure subcategory matching with whitespace flexibility
                queryObject.subCategory = { $regex: `^\\s*${trimmedSub}\\s*$`, $options: 'i' };     
            }
        }     

        // 3. Handle text search input over trimmed titles and descriptions
        if (search) {       
            const trimmedSearch = search.trim();
            queryObject.$or = [         
                { title: { $regex: trimmedSearch, $options: 'i' } },         
                { description: { $regex: trimmedSearch, $options: 'i' } }       
            ];     
        }      
      
        // Fetch the perfectly filtered product collection from MongoDB
        const products = await Product.find(queryObject);     
        res.status(200).json(products);   
    } catch (error) {     
        res.status(500).json({ message: "Server Error", error: error.message });   
    } 
};

// 2. GET SINGLE PRODUCT DETAILS 
const getProductById = async (req, res) => { 
    try { 
        const product = await Product.findById(req.params.id); 
        if (!product) return res.status(404).json({ message: "Product not found" }); 
        res.status(200).json(product); 
    } catch (error) { 
        res.status(500).json({ message: "Server Error", error: error.message }); 
    } 
}; 

// 3. UPDATE LIVE PRODUCT (Handles data payload updates from frontend dashboard inline edits)
const updateProduct = async (req, res) => {
    try {
        const { title, description, price, imageUrls, category, subCategory, stock, sizes } = req.body;
        
        const product = await Product.findById(req.params.id);

        if (product) {
            product.title = title || product.title;
            product.description = description || product.description;
            product.price = price !== undefined ? price : product.price;
            product.imageUrls = imageUrls || product.imageUrls;
            product.category = category || product.category;
            product.subCategory = subCategory || product.subCategory;
            product.stock = stock !== undefined ? stock : product.stock;
            product.sizes = sizes || product.sizes;

            const updatedProduct = await product.save();
            res.status(200).json(updatedProduct);
        } else {
            res.status(404).json({ message: "Product not found in system collections" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error updating product parameters", error: err.message });
    }
};
 
// Exporting all modules safely together
module.exports = { 
    getProducts, 
    getProductById, 
    updateProduct 
};