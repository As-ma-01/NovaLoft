const Product = require('../models/Product'); 

const FOOTWEAR_KEYWORDS = ['shoe', 'shoes', 'sneaker', 'sneakers', 'sandal', 'sandals', 'loafer', 'loafers', 'boot', 'boots', 'trainer', 'trainers', 'oxford'];

const buildFootwearMatch = () => ({
    $or: [
        { subCategory: 'Footwear' },
        { title: { $regex: FOOTWEAR_KEYWORDS.join('|'), $options: 'i' } },
        { description: { $regex: FOOTWEAR_KEYWORDS.join('|'), $options: 'i' } }
    ]
});
 
// 1. GET ALL PRODUCTS (With Search and Filtering Features) 
const getProducts = async (req, res) => {   
    try {     
        const { search, category, subCategory } = req.query;     
        const queryObject = {};      
        if (category && category !== 'All') {       
            queryObject.category = category;     
        }     
        if (subCategory && subCategory !== 'All') {       
            if (subCategory === 'Footwear') {
                queryObject.$and = [...(queryObject.$and || []), buildFootwearMatch()];
            } else {
                queryObject.subCategory = subCategory;    
            }
        }
        if (search) {      
            queryObject.$and = [
                ...(queryObject.$and || []),
                {
                    $or: [         
                        { title: { $regex: search, $options: 'i' } },         
                        { description: { $regex: search, $options: 'i' } }       
                    ]
                }
            ];    
        }      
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
        res.status(500).json({ message: "Server Error", error: error.message 
}); 
    } 
}; 
 
module.exports = { getProducts, getProductById };