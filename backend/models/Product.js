const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({ 
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },   
    price: { type: Number, required: true },   
    offerPrice: { type: Number, default: null }, 
    // Mapped for Pravya's feature integration   
    imageUrls: [{ type: String, required: true }],   
    category: { type: String, required: true }, 
    // e.g., 'Men', 'Women', 'Kids', 'Accessories'   
    subCategory: { type: String, default: 'General' }, 
    // e.g., 'Bags', 'Belts', 'Watches'   
    sizes: [{ type: String }], // Array supporting ['M', 'L', 'XL'] size configurations   
    stock: { type: Number, required: true, default: 0 },   
    reviews: [     
        {       
            username: String,       
            rating: Number,       
            comment: String,       
            createdAt: { type: Date, default: Date.now }     
        }   
    ] // Initialized feedback model for Anu's workflow alignment 
    }, { timestamps: true });  
    module.exports = mongoose.model('Product', productSchema); 