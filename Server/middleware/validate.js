const { AppError } = require('./errorHandler');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

const isHttpUrl = (value) => {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const fail = (message) => {
  throw new AppError(message, 400);
};

const requireFields = (body, fields) => {
  if (!body || typeof body !== 'object') {
    fail('Request body is required');
  }
  fields.forEach((field) => {
    if (body[field] === undefined || body[field] === null || body[field] === '') {
      fail(`${field} is required`);
    }
  });
};

const validateRegister = (req, _res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!isNonEmptyString(name) || name.trim().length < 2) {
      fail('Name must be at least 2 characters');
    }
    if (!isNonEmptyString(email) || !EMAIL_RE.test(email.trim())) {
      fail('A valid email is required');
    }
    if (typeof password !== 'string' || password.length < 6) {
      fail('Password must be at least 6 characters');
    }
    next();
  } catch (err) {
    next(err);
  }
};

const validateLogin = (req, _res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!isNonEmptyString(email) || !EMAIL_RE.test(email.trim())) {
      fail('A valid email is required');
    }
    if (typeof password !== 'string' || password.length === 0) {
      fail('Password is required');
    }
    next();
  } catch (err) {
    next(err);
  }
};

const validateProductFields = (body, { partial }) => {
  const fields = ['name', 'description', 'price', 'category', 'image', 'stock'];
  if (!partial) {
    requireFields(body, fields);
  } else if (!body || typeof body !== 'object') {
    fail('Request body is required');
  } else if (!fields.some((field) => body[field] !== undefined)) {
    fail('Provide at least one field to update');
  }

  if (body.name !== undefined) {
    if (!isNonEmptyString(body.name)) fail('Name is required');
    if (body.name.trim().length > 120) fail('Name must be at most 120 characters');
  }
  if (body.description !== undefined) {
    if (!isNonEmptyString(body.description)) fail('Description is required');
  }
  if (body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price <= 0) {
      fail('Price must be a number greater than 0');
    }
  }
  if (body.category !== undefined && !isNonEmptyString(body.category)) {
    fail('Category is required');
  }
  if (body.image !== undefined && !isHttpUrl(body.image)) {
    fail('Image must be a valid http or https URL');
  }
  if (body.stock !== undefined) {
    const stock = Number(body.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      fail('Stock must be a whole number of 0 or more');
    }
  }
};

const validateProduct = (req, _res, next) => {
  try {
    validateProductFields(req.body, { partial: false });
    next();
  } catch (err) {
    next(err);
  }
};

const validateProductUpdate = (req, _res, next) => {
  try {
    validateProductFields(req.body, { partial: true });
    next();
  } catch (err) {
    next(err);
  }
};

const validateOrder = (req, _res, next) => {
  try {
    const { items, shippingAddress } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      fail('Order must include at least one item');
    }
    if (items.length > 50) {
      fail('An order can include at most 50 items');
    }

    items.forEach((item, index) => {
      const productId = item && (item.product || item.productId);
      if (!isNonEmptyString(String(productId || ''))) {
        fail(`Item ${index + 1} is missing a product id`);
      }
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        fail(`Item ${index + 1} quantity must be a whole number from 1 to 99`);
      }
      const weight = Number(item.weight);
      if (!Number.isFinite(weight) || weight <= 0 || weight > 5000) {
        fail(`Item ${index + 1} weight must be a positive number of grams`);
      }
    });

    if (!shippingAddress || typeof shippingAddress !== 'object') {
      fail('Shipping address is required');
    }

    const { fullName, email, phone, address, city, zip } = shippingAddress;
    if (!isNonEmptyString(fullName) || fullName.trim().length < 2) {
      fail('Shipping full name is required');
    }
    if (!isNonEmptyString(email) || !EMAIL_RE.test(email.trim())) {
      fail('A valid shipping email is required');
    }
    if (!isNonEmptyString(phone) || !/^[\d\s+()-]{7,20}$/.test(phone.trim())) {
      fail('A valid shipping phone number is required');
    }
    if (!isNonEmptyString(address) || address.trim().length < 5) {
      fail('Shipping street address is required');
    }
    if (!isNonEmptyString(city) || city.trim().length < 2) {
      fail('Shipping city is required');
    }
    if (!isNonEmptyString(zip) || !/^[A-Za-z0-9\s-]{4,10}$/.test(zip.trim())) {
      fail('A valid ZIP or postal code is required');
    }

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  validateRegister,
  validateLogin,
  validateProduct,
  validateProductUpdate,
  validateOrder,
};
