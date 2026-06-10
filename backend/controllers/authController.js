const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 1. REGISTER USER 
//  modification snippet 
const registerUser = async (req, res) => { 
  try { 
    const { username, email, password, isAdmin } = req.body; 
    const userExists = await User.findOne({ email: email.toLowerCase() }); 
    if (userExists) return res.status(400).json({ message: "User already exists" }); 
 
    const salt = await bcrypt.genSalt(10); 
    const hashedPassword = await bcrypt.hash(password, salt); 
 
    const newUser = await User.create({ 
      username, 
      email: email.toLowerCase(), 
      password: hashedPassword, 
      isAdmin: isAdmin || false // Securely maps user or admin options 
    }); 
 
    res.status(201).json({ message: "User registered successfully!" }); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
}; 

// 2. LOGIN USER 
const loginUser = async (req, res) => {
    try {
        const identifier = req.body.email?.trim();
        const password = req.body.password;
        if (!identifier || !password) return res.status(400).json({ message: "Email and password are required" });
        const safeIdentifier = identifier.toLowerCase();
        const emailRegex = new RegExp(`^${escapeRegExp(safeIdentifier)}$`, 'i');
        const user = await User.findOne({
            $or: [
                { email: emailRegex },
                { username: identifier }
            ]
        });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });
        // Validate password [cite: 13] 
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
        // Generate a secure JWT Token [cite: 30] 
        const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ 
            token, 
            user: { id: user._id, username: user.username, email: user.email, isAdmin: user.isAdmin } 
        });
        } catch (error) { 
            res.status(500).json({ message: error.message }); 
        } 
};
module.exports = { registerUser, loginUser };


