const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError, asyncHandler } = require('../middleware/errorHandler');

const signToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new AppError('Server error', 500);
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = asyncHandler(async (req, res) => {
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError('An account with this email already exists', 400);
  }

  const user = await User.create({
    name,
    email,
    password,
    role: 'user',
  });

  res.status(201).json({
    user: user.toJSON(),
    token: signToken(user._id),
  });
});

const login = asyncHandler(async (req, res) => {
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password;

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  res.json({
    user: user.toJSON(),
    token: signToken(user._id),
  });
});

module.exports = { register, login };
