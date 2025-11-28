const jwt = require('jsonwebtoken');

// Middleware to check if user is authenticated
const authMiddleware = (req, res, next) => {
  try {
    // Extract token from Authorization header (format: "Bearer <token>")
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    // If no token provided, deny access
    if (!token) {
      return res.status(401).json({ message: 'Нет токена, доступ запрещен' });
    }

    // Verify JWT token and decode user data
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Attach user data to request object for use in route handlers
    req.user = decoded;
    next(); // Continue to next middleware/route handler

  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ message: 'Токен недействителен' });
  }
};

const optionalAuth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    // If token exists, verify it and attach user data
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      req.user = decoded;
    }
    
    // Always continue
    next();
  } catch (error) {
    // Ignore token validation errors - just continue without user data
    next();
  }
};

module.exports = authMiddleware;
module.exports.optionalAuth = optionalAuth;