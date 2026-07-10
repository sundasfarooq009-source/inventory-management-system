const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    productCode: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    supplier: {
        type: String,
        required: [true, 'Please add a supplier']
    },
    purchasePrice: {
        type: Number,
        required: [true, 'Please add a purchase price'],
        min: [0, 'Purchase price cannot be negative']
    },
    sellingPrice: {
        type: Number,
        required: [true, 'Please add a selling price'],
        validate: {
            validator: function(value) {
                return value >= this.purchasePrice;
            },
            message: 'Selling price cannot be lower than purchase price'
        }
    },
    quantity: {
        type: Number,
        required: [true, 'Please add quantity'],
        min: [0, 'Quantity cannot be negative']
    },
    minimumStockLevel: {
        type: Number,
        required: [true, 'Please add minimum stock level'],
        min: [0, 'Minimum stock level cannot be negative']
    },
    productImage: {
        type: String,
        default: 'no-image.jpg'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', ProductSchema);