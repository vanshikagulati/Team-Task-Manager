const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect route
const protect = async (req, res, next) => {
  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      const token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select('-password');

      return next();
    }

    return res.status(401).json({ message: 'Not authorized, no token' });

  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: 'Token failed' });
  }
};

// Admin middleware
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    return next();
  }

  return res.status(403).json({ message: 'Not authorized as Admin' });
};

module.exports = { protect, admin };