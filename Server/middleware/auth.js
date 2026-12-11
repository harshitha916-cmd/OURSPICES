const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError, asyncHandler } = require('./errorHandler');

const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    throw new AppError('Not authorized, no token', 401);
  }

  if (!process.env.JWT_SECRET) {
    throw new AppError('Server error', 500);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError('Not authorized, token failed', 401);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError('Not authorized, user not found', 401);
  }

  req.user = user;
  next();
});

const adminOnly = (req, _res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  next(new AppError('Admin access required', 403));
};

module.exports = { protect, adminOnly };
