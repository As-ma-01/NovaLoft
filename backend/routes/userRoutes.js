const express = require('express');
const router = express.Router();

// Imports from controller
const { getAllUsers, toggleBanUser, deleteUser } = require('../controllers/userController');

// Imports from middleware
const { protect, admin } = require('../middleware/authMiddleware');

// Route definitions
router.get('/', protect, admin, getAllUsers);
router.put('/ban/:id', protect, admin, toggleBanUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;