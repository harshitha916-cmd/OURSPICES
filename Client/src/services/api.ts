import axios from 'axios';
import { toast } from '@/utils/toast';

// ---------------------------------------------------------------------------
// Types (same as before)
// ---------------------------------------------------------------------------

export type Category = 'Whole Spices' | 'Ground Spices' | 'Masalas' | 'Seeds';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // price per 100g
  image: string;
  category: Category;
  stock: number;
  origin: string;
  rating: number;
  reviews: number;
}

export type ProductInput = Omit<Product, 'id' | 'rating' | 'reviews'>;

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  weight: 100 | 250 | 500;
  unitPrice: number; // price for the chosen weight
  quantity: number;
}

export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type OrderStatus = 'Pending' | 'Shipped' | 'Delivered';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  weight: number;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  userId: string;
  customerName: string;
  address: string;
  city: string;
  zip: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
}

export interface ShippingForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
}

export const CATEGORIES: Category[] = [
  'Whole Spices',
  'Ground Spices',
  'Masalas',
  'Seeds',
];

export const WEIGHT_OPTIONS: Array<100 | 250 | 500> = [100, 250, 500];

// ---------------------------------------------------------------------------
// Axios setup: address of the kitchen + the ID card (token)
// ---------------------------------------------------------------------------

const TOKEN_KEY = 'ourspices-token';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function errorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    if (err.response?.data?.message) return err.response.data.message;
    if (!err.response) return 'Cannot reach the server. Is the backend running?';
  }
  return fallback;
}

// ---------------------------------------------------------------------------
// Translators: backend language -> frontend language
// ---------------------------------------------------------------------------

function mapUser(u: any): User {
  return {
    id: String(u.id ?? u._id),
    name: u.name,
    email: u.email,
    role: u.role === 'admin' ? 'admin' : 'customer',
  };
}

function mapProduct(p: any): Product {
  return {
    id: String(p.id ?? p._id),
    name: p.name,
    description: p.description ?? '',
    price: Number(p.price),
    image: p.image ?? '',
    category: p.category,
    stock: Number(p.stock ?? 0),
    origin: p.origin ?? 'India',
    rating: Number(p.rating ?? 4.5),
    reviews: Number(p.reviews ?? 0),
  };
}

function mapOrder(o: any): Order {
  const s = o.shippingAddress;
  const isObj = s && typeof s === 'object';
  const userRef = o.user && typeof o.user === 'object' ? (o.user.id ?? o.user._id) : o.user;

  return {
    id: String(o.id ?? o._id),
    date: o.createdAt ?? new Date().toISOString(),
    userId: String(userRef ?? ''),
    customerName: isObj ? (s.fullName ?? s.name ?? '') : '',
    address: isObj ? (s.address ?? '') : String(s ?? ''),
    city: isObj ? (s.city ?? '') : '',
    zip: isObj ? (s.zip ?? s.postalCode ?? '') : '',
    items: (o.items ?? []).map((i: any) => {
      const prod = i.product && typeof i.product === 'object' ? (i.product.id ?? i.product._id) : i.product;
      return {
        productId: String(i.productId ?? prod ?? ''),
        name: i.name,
        image: i.image ?? '',
        weight: Number(i.weight),
        unitPrice: Number(i.unitPrice ?? i.price),
        quantity: Number(i.quantity),
      };
    }),
    total: Number(o.totalAmount ?? o.total ?? 0),
    status: (o.status ?? 'Pending') as OrderStatus,
  };
}

// ---------------------------------------------------------------------------
// Real API calls (same function names as before)
// ---------------------------------------------------------------------------

export async function loginUser(email: string, password: string): Promise<User> {
  try {
    const { data } = await API.post('/auth/login', { email: email.trim(), password });
    localStorage.setItem(TOKEN_KEY, data.token);
    return mapUser(data.user);
  } catch (err) {
    throw new Error(errorMessage(err, 'Invalid email or password'));
  }
}

export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<User> {
  try {
    const { data } = await API.post('/auth/register', {
      name: name.trim(),
      email: email.trim(),
      password,
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    return mapUser(data.user);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not create the account'));
  }
}

export async function getProducts(): Promise<Product[]> {
  try {
    const { data } = await API.get('/products');
    const list = Array.isArray(data) ? data : data.products ?? [];
    return list.map(mapProduct);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not load products'));
  }
}

export async function getProductById(id: string): Promise<Product> {
  try {
    const { data } = await API.get(`/products/${id}`);
    return mapProduct(data.product ?? data);
  } catch (err) {
    throw new Error(errorMessage(err, 'Product not found'));
  }
}

export async function addProduct(input: ProductInput): Promise<Product> {
  try {
    const { data } = await API.post('/products', input);
    return mapProduct(data.product ?? data);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not add the product'));
  }
}

export async function updateProduct(id: string, input: ProductInput): Promise<Product> {
  try {
    const { data } = await API.put(`/products/${id}`, input);
    return mapProduct(data.product ?? data);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not update the product'));
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    await API.delete(`/products/${id}`);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not delete the product'));
  }
}

export async function createOrder(
  _user: User,
  form: ShippingForm,
  items: OrderItem[],
  total: number
): Promise<Order> {
  try {
    const { data } = await API.post('/orders', {
      items: items.map((i) => ({
        product: i.productId,
        productId: i.productId,
        name: i.name,
        image: i.image,
        price: i.unitPrice,
        weight: i.weight,
        quantity: i.quantity,
      })),
      totalAmount: total,
      shippingAddress: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        zip: form.zip,
      },
    });
    return mapOrder(data.order ?? data);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not place the order'));
  }
}

export async function getMyOrders(_userId?: string): Promise<Order[]> {
  try {
    const { data } = await API.get('/orders/my-orders');
    const list = Array.isArray(data) ? data : data.orders ?? [];
    return list.map(mapOrder);
  } catch (err) {
    throw new Error(errorMessage(err, 'Could not load your orders'));
  }
}

export function priceForWeight(basePrice: number, weight: 100 | 250 | 500): number {
  const factor = weight === 100 ? 1 : weight === 250 ? 2.5 : 5;
  return +(basePrice * factor).toFixed(2);
}

export function showDemoCredentials() {
  toast('Demo admin: admin@ourspices.com / admin123', 'info');
}