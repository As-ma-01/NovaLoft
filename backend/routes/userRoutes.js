const express = require('express');
const router = express.Router();

// Import the admin functions from your userController
const { getAllUsers, toggleBanUser, deleteUser } = require('../controllers/userController');

// Import authorization token verification middlewares
const { protect, admin } = require('../middleware/authMiddleware');

// Mount the admin-only middleware across all management endpoint workflows
router.get('/', protect, admin, getAllUsers);
router.put('/:id/ban', protect, admin, toggleBanUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;