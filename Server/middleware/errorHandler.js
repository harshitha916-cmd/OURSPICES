class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const notFound = (req, _res, next) => {
  next(new AppError(`Not found - ${req.originalUrl}`, 404));
};

const errorHandler = (err, _req, res, _next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Server error';

  if (message === 'Not allowed by CORS') {
    statusCode = 403;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid id';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((entry) => entry.message)
      .join('. ');
  } else if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyPattern || {})[0];
    message =
      field === 'email'
        ? 'An account with this email already exists'
        : 'Duplicate value';
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON';
  }

  if (statusCode >= 500) {
    console.error(err);
    message = 'Server error';
  }

  res.status(statusCode).json({ message });
};

module.exports = { AppError, asyncHandler, notFound, errorHandler };
