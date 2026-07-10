const express = require('express');
const router = express.Router();
const { createProduct, getProducts } = require('../controllers/productController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Protect creation route so only Admin and Manager can add products
router.post('/', protect, authorizeRoles('Admin', 'Manager'), createProduct);
router.get('/', protect, getProducts);

module.exports = router;