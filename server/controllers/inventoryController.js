const Product = require('../models/Product');

// @desc    Get all products falling below minimum stock thresholds
// @route   GET /api/inventory/low-stock
const getLowStockAlerts = async (req, res) => {
    try {
        const lowStockProducts = await Product.find({
            $expr: { $lte: ["$quantity", "$minimumStockLevel"] }
        });

        res.json({
            success: true,
            count: lowStockProducts.length,
            alerts: lowStockProducts.map(p => ({
                productCode: p.productCode,
                name: p.name,
                currentStock: p.quantity,
                threshold: p.minimumStockLevel,
                status: p.quantity === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK'
            }))
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getLowStockAlerts };