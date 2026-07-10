const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Process a new customer order with business rules validation
// @route   POST /api/orders
const placeOrder = async (req, res) => {
    try {
        const { items } = req.body;
        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'No items provided for this order' });
        }

        let calculatedTotal = 0;
        const processedItems = [];

        // Critical Business Logic Validation Loop
        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ success: false, message: `Product with ID ${item.productId} not found` });
            }

            // CRITICAL REQUIREMENT: Verify stock availability
            if (product.quantity < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for product ${product.name}. Available: ${product.quantity}, Requested: ${item.quantity}`
                });
            }

            // Deduct local stock inventory
            product.quantity -= item.quantity;
            await product.save();

            calculatedTotal += product.sellingPrice * item.quantity;
            processedItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.sellingPrice
            });
        }

        // Auto-generate secure Order Identification String
        const orderId = `ASE-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

        const order = await Order.create({
            orderId,
            items: processedItems,
            totalAmount: calculatedTotal,
            status: 'Completed'
        });

        res.status(201).json({ success: true, order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { placeOrder };