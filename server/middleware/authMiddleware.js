const jwt = require('jsonwebtoken');
const User = require('../models/user');

// Verify JSON Web Token (JWT) to protect routes
const protect = async (req, res, next) => {
    let token;

    // Check for token in authorization headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token from string "Bearer <token>"
            token = req.headers.authorization.split(' ')[1];

            // Decode and verify token using the secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch user from database using decoded ID and attach to request context
            req.user = await User.findById(decoded.id);
            
            next();
        } catch (error) {
            return res.status(401).json({ success: false, message: 'Not authorized, token validation failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
    }
};

// Restrict access based on specific account system roles
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: `Role (${req.user ? req.user.role : 'Unknown'}) is not authorized to access this resource` 
            });
        }
        next();
    };
};

module.exports = { protect, authorizeRoles };