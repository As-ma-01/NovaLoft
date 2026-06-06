const jwt = require('jsonwebtoken'); 
const User = require('../models/User'); 
 
// Middleware to verify if the user is logged in 
const protect = async (req, res, next) => { 
    let token; 
 
    if (req.headers.authorization && 
req.headers.authorization.startsWith('Bearer')) { 
        try { 
            // Extract token from Bearer string 
            token = req.headers.authorization.split(' ')[1]; 
 
            // Verify token payload snapshot against backend environment secret keys 
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 
'fallback_secret_key'); 
 
            // Select user data profile excluding the hashed password string 
node 
            req.user = await User.findById(decoded.id).select('-password'); 
             
            return next(); 
        } catch (error) { 
            return res.status(401).json({ message: "Not authorized, token validation failed" }); 
        } 
    } 
 
    if (!token) { 
        return res.status(401).json({ message: "Not authorized, missing session token string" }); 
    } 
}; 
 
// Middleware to verify if the logged-in user is an administrator  
const admin = (req, res, next) => { 
    if (req.user && req.user.isAdmin) { 
        next(); // User is an admin, grant access to route  
    } else { 
        res.status(403).json({ message: "Access denied: Administrative privileges required" }); 
    } 
}; 
 
module.exports = { protect, admin };