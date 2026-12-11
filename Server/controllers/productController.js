const Product = require('../models/Product');
const { AppError, asyncHandler } = require('../middleware/errorHandler');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const pickProduct = (body) => {
  const product = {};
  if (body.name !== undefined) product.name = body.name.trim();
  if (body.description !== undefined) product.description = body.description.trim();
  if (body.price !== undefined) product.price = Number(body.price);
  if (body.category !== undefined) product.category = body.category.trim();
  if (body.image !== undefined) product.image = body.image.trim();
  if (body.stock !== undefined) product.stock = Number(body.stock);
  return product;
};

const getProducts = asyncHandler(async (req, res) => {
  const filter = {};
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';

  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: pattern }, { description: pattern }, { category: pattern }];
  }
  if (category) {
    filter.category = new RegExp(`^${escapeRegex(category)}$`, 'i');
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  res.json(product);
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(pickProduct(req.body));
  res.status(201).json(product);
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  Object.assign(product, pickProduct(req.body));
  await product.save();
  res.json(product);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
