const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { protect, authorizeRoles } = require('./middleware/authMiddleware');

// Load environment configuration variables
dotenv.config();

// Execute Database Connection Helper
connectDB();

const app = express();

// Standard Body Parser and Security Middleware Layer
app.use(express.json());
app.use(cors());

// Link Authentication Router Modules
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
// Test Base Application Route Handler
app.get('/', (req, res) => {
    res.json({ message: 'Enterprise Inventory Management System Backend API is active.' });
});

// Protected Route Example (Only accessible by Admins and Managers)
app.get('/api/admin-dashboard', protect, authorizeRoles('Admin', 'Manager'), (req, res) => {
    res.json({ message: 'Welcome to the secure administrative inventory view!' });
});

// Configure Active Server Listener Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in production layer on port: ${PORT}`);
});