const Product = require('../models/Product');

// @desc    Create new product with auto-generated code
// @route   POST /api/products
const createProduct = async (req, res) => {
    try {
        // Auto-generation logic for unique Product Code
        const count = await Product.countDocuments();
        const nextNumber = String(count + 1).padStart(4, '0');
        const productCode = `ASE-PRD-${nextNumber}`;

        // Add auto-generated code into the product data
        const productData = { ...req.body, productCode };
        const product = await Product.create(productData);

        res.status(201).json({ success: true, data: product });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { createProduct, getProducts };