const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { AppError, asyncHandler } = require('../middleware/errorHandler');

const roundMoney = (value) => Math.round(value * 100) / 100;

const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress } = req.body;
  const snapshots = [];
  const productsById = new Map();

  for (const item of items) {
    const productId = String(item.product || item.productId || '');
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      throw new AppError('Invalid product id', 400);
    }

    let product = productsById.get(productId);
    if (!product) {
      product = await Product.findById(productId);
      if (!product) {
        throw new AppError('Product not found', 404);
      }
      productsById.set(productId, product);
    }

    const quantity = Number(item.quantity);
    const weight = Number(item.weight);
    snapshots.push({
      product: product._id,
      name: product.name,
      image: product.image,
      price: roundMoney(product.price * (weight / 100)),
      weight,
      quantity,
    });
  }

  const demand = new Map();
  snapshots.forEach((snapshot) => {
    const key = snapshot.product.toString();
    demand.set(key, (demand.get(key) || 0) + snapshot.quantity);
  });

  for (const [productId, quantity] of demand) {
    const product = productsById.get(productId);
    if (product.stock < quantity) {
      throw new AppError(`Not enough stock for ${product.name}`, 400);
    }
  }

  const decremented = [];
  let order;
  try {
    for (const [productId, quantity] of demand) {
      const product = productsById.get(productId);
      const updated = await Product.findOneAndUpdate(
        { _id: productId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
      );
      if (!updated) {
        throw new AppError(`Not enough stock for ${product.name}`, 400);
      }
      decremented.push({ product: productId, quantity });
    }

    const totalAmount = roundMoney(
      snapshots.reduce((sum, snapshot) => sum + snapshot.price * snapshot.quantity, 0)
    );

    order = await Order.create({
      user: req.user._id,
      items: snapshots,
      totalAmount,
      shippingAddress: {
        fullName: shippingAddress.fullName.trim(),
        email: shippingAddress.email.trim().toLowerCase(),
        phone: shippingAddress.phone.trim(),
        address: shippingAddress.address.trim(),
        city: shippingAddress.city.trim(),
        zip: shippingAddress.zip.trim(),
      },
      status: 'Pending',
    });
  } catch (err) {
    await Promise.all(
      decremented.map((entry) =>
        Product.updateOne({ _id: entry.product }, { $inc: { stock: entry.quantity } })
      )
    );
    throw err;
  }

  res.status(201).json(order);
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = { createOrder, getMyOrders };
