const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const ADMIN_EMAIL = 'admin@ourspices.com';

const products = [
  {
    name: 'Turmeric Powder',
    description:
      'Stone-ground Kerala turmeric with an earthy, peppery aroma and a brilliant golden hue. A pinch brings color and warmth to curries, rice, and golden milk.',
    price: 3.5,
    category: 'Ground Spices',
    image:
      'https://images.pexels.com/photos/6104651/pexels-photo-6104651.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 120,
  },
  {
    name: 'Green Cardamom',
    description:
      'Hand-picked cardamom pods from the Western Ghats, sun-dried to lock in their eucalyptus-sweet fragrance. Ideal for biryanis, kheer, and chai.',
    price: 12.9,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/6086300/pexels-photo-6086300.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 60,
  },
  {
    name: 'Cumin Seeds',
    description:
      'Whole cumin seeds with a warm, nutty character. Dry-toast them or bloom them in hot ghee as the base of a curry.',
    price: 2.8,
    category: 'Seeds',
    image:
      'https://images.pexels.com/photos/10487762/pexels-photo-10487762.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 200,
  },
  {
    name: 'Black Peppercorns',
    description:
      'Bold Malabar black peppercorns that crackle with heat when freshly ground. Dense berries with a deep, pungent aroma.',
    price: 5.4,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/8559086/pexels-photo-8559086.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 90,
  },
  {
    name: 'Ceylon Cinnamon Sticks',
    description:
      'True Ceylon cinnamon in soft, papery quills with a delicate honeyed sweetness. Gentler than cassia, for biryanis, chocolate, and stews.',
    price: 6.2,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/14381804/pexels-photo-14381804.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 45,
  },
  {
    name: 'Whole Cloves',
    description:
      'Deeply aromatic cloves with a warming sweetness. Hand-picked just before flowering and sun-dried. Essential for garam masala and mulled drinks.',
    price: 4.1,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/6087276/pexels-photo-6087276.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 70,
  },
  {
    name: 'Red Chilli Powder',
    description:
      'Sun-ripened Kashmiri and Byadgi chillies milled to a fine, vivid powder. Warm heat without harshness for tandoori, curries, and pickles.',
    price: 3.2,
    category: 'Ground Spices',
    image:
      'https://images.pexels.com/photos/5107129/pexels-photo-5107129.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 150,
  },
  {
    name: 'Coriander Seeds',
    description:
      'Plump coriander seeds with a floral, citrusy aroma. Crush them for curries and rubs, or steep them whole in broths.',
    price: 2.4,
    category: 'Seeds',
    image:
      'https://images.pexels.com/photos/5988179/pexels-photo-5988179.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 180,
  },
  {
    name: 'Garam Masala',
    description:
      'A house blend of twelve dry-roasted spices, ground in small batches. Cardamom, cinnamon, cloves, and black pepper for finishing North Indian dishes.',
    price: 4.6,
    category: 'Masalas',
    image:
      'https://images.pexels.com/photos/31280796/pexels-photo-31280796.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 85,
  },
  {
    name: 'Biryani Masala',
    description:
      'A fragrant masala built for celebration rice dishes. Whole spices roasted separately, then blended with rose petals and green cardamom.',
    price: 5.1,
    category: 'Masalas',
    image:
      'https://images.pexels.com/photos/8649386/pexels-photo-8649386.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 55,
  },
  {
    name: 'Chai Masala',
    description:
      'Green cardamom, ginger, cinnamon, and clove, ground coarse so the aroma blooms in hot milk. The blend for a proper cup of chai.',
    price: 4.0,
    category: 'Masalas',
    image:
      'https://images.pexels.com/photos/8760461/pexels-photo-8760461.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 110,
  },
  {
    name: 'Yellow Mustard Seeds',
    description:
      'Sharp mustard seeds that pop and sizzle in hot oil — the start of a tempering. Also excellent pickled or ground for dressings.',
    price: 1.9,
    category: 'Seeds',
    image:
      'https://images.pexels.com/photos/18346906/pexels-photo-18346906.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 220,
  },
  {
    name: 'Fennel Seeds',
    description:
      'Sweet, cooling fennel seeds with notes of anise. Chew them after a meal, or add them to curries, breads, and sausage.',
    price: 2.2,
    category: 'Seeds',
    image:
      'https://images.pexels.com/photos/5988041/pexels-photo-5988041.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 130,
  },
  {
    name: 'Star Anise',
    description:
      'Eight-pointed stars with a bold licorice-sweet flavor. One pod can season a pot of pho, mulled wine, or masala chai.',
    price: 5.8,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/30112806/pexels-photo-30112806.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 40,
  },
  {
    name: 'Kashmiri Saffron Threads',
    description:
      'Hand-harvested saffron from Pampore. Deep crimson threads with honeyed, floral undertones — a few strands turn rice, milk, or dessert gold.',
    price: 24.9,
    category: 'Whole Spices',
    image:
      'https://images.pexels.com/photos/33654800/pexels-photo-33654800.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    stock: 12,
  },
];

async function seed() {
  await connectDB();

  await Product.deleteMany({});
  const created = await Product.insertMany(products);

  let admin = await User.findOne({ email: ADMIN_EMAIL });
  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: ADMIN_EMAIL,
      password: 'admin123',
      role: 'admin',
    });
    console.log('Created admin user');
  } else {
    console.log('Admin user already exists');
  }

  console.log(`Seeded ${created.length} products`);
  console.log(`Admin login: ${ADMIN_EMAIL} / admin123`);
  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error(err.message || err);
  await mongoose.disconnect();
  process.exit(1);
});
