const express = require('express');
const router = express.Router();

// Imports from controllers
const { registerUser, loginUser } = require('../controllers/authController');
const { updateUserProfile } = require('../controllers/userController');

// Imports from middleware (Use 'protect' because 'verifyToken' does not exist)
const { protect } = require('../middleware/authMiddleware');

// Route Definitions
router.post('/register', registerUser);
router.post('/login', loginUser);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
