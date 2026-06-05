const mongoose = require('mongoose'); 
const productSchema = new mongoose.Schema({ 
title: { type: String, required: true, trim: true }, 
description: { type: String, required: true }, 
price: { type: Number, required: true }, 
imageUrls: [{ type: String, required: true }], // Array of strings to support multiple images 
category: { type: String, required: true },    
// e.g., 'Men', 'Women', 'Accessories'
stock: { type: Number, required: true, default: 0 } 
}, { timestamps: true }); 
module.exports = mongoose.model('Product', productSchema);