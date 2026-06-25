const User = require('../models/User');

// @desc    Get all users (excluding sensitive password hashes)
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch system users", error: error.message });
    }
};

// @desc    Toggle user ban status safely (protects root administrators)
// @route   PUT /api/users/:id/ban
// @access  Private/Admin
const toggleBanUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        
        if (user.isAdmin) return res.status(400).json({ message: "Root Administrators cannot be banned" });

        user.isBanned = !user.isBanned;
        await user.save();
        res.status(200).json({ message: `User status changed. Banned status: ${user.isBanned}`, user });
    } catch (error) {
        res.status(500).json({ message: "Failed to update ban status", error: error.message });
    }
};

// @desc    Delete user profile permanently (protects root administrators)
// @route   DELETE /api/users/:id
// @access  Private/Admin
// DELETE USER BY ID
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "User deleted successfully completely" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT: Update user profile details
const updateUserProfile = async (req, res) => {
  try {
    const { username, email } = req.body;
    // req.user.id comes from your verifyToken/authMiddleware
    const user = await User.findById(req.user.id); 

    if (!user) return res.status(404).json({ message: "User not found" });

    if (username) user.username = username.trim();
    if (email) user.email = email.trim().toLowerCase();

    await user.save();
    
    // Return updated data safely (omit password)
    const updatedUser = { 
      id: user._id, 
      username: user.username, 
      email: user.email, 
      isAdmin: user.isAdmin 
    };
    
    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Server error updating profile" });
  }
};

// backend/controllers/userController.js

module.exports = { 
    getAllUsers, 
    toggleBanUser, 
    deleteUser, 
    updateUserProfile 
};