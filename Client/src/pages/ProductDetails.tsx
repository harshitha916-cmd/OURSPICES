import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Minus, Package, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import Spinner from '@/components/Spinner';
import EmptyState from '@/components/EmptyState';
import { SmartImage } from '@/components/SmartImage';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/format';
import {
  getProductById,
  priceForWeight,
  WEIGHT_OPTIONS,
  type Product,
} from '@/services/api';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [weight, setWeight] = useState<100 | 250 | 500>(100);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    getProductById(id ?? '')
      .then((p) => {
        setProduct(p);
        setWeight(100);
        setQuantity(1);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner fullPage />;

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState
          icon={Package}
          title="Product not found"
          subtitle="This spice may have been removed from our pantry."
          action={
            <Link to="/products" className="btn-primary">
              Back to shop
            </Link>
          }
        />
      </div>
    );
  }

  const unitPrice = priceForWeight(product.price, weight);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      weight,
      unitPrice,
      quantity,
    });
    navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-cocoa-500 transition-colors hover:text-saffron-600"
      >
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image */}
        <div className="animate-fade-up">
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <SmartImage
              src={product.image}
              alt={`${product.name} — ${product.category} from ${product.origin}`}
              className="aspect-square w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-cream-light/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-cocoa-700 shadow-soft">
              {product.category}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: 'Fast delivery' },
              { icon: ShieldCheck, label: 'Quality checked' },
              { icon: Package, label: `${product.stock} in stock` },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white px-2 py-3 text-xs font-bold text-cocoa-600 ring-1 ring-cocoa-100/70"
              >
                <Icon className="h-4 w-4 text-saffron-500" /> {label}
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="animate-fade-up">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? 'fill-turmeric-500 text-turmeric-500'
                      : 'text-cocoa-100'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-bold text-cocoa-700">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-cocoa-300">({product.reviews} reviews)</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm font-bold uppercase tracking-widest text-saffron-600">
            Origin: {product.origin}
          </p>
          <p className="mt-5 leading-relaxed text-cocoa-500">{product.description}</p>

          <div className="mt-6 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60">
            {/* Weight options */}
            <h3 className="field-label">Choose weight</h3>
            <div className="grid grid-cols-3 gap-3">
              {WEIGHT_OPTIONS.map((w) => (
                <button
                  key={w}
                  onClick={() => setWeight(w)}
                  className={`rounded-2xl border-2 px-2 py-3 text-center transition-all duration-200 ${
                    weight === w
                      ? 'border-saffron-500 bg-saffron-50 shadow-soft'
                      : 'border-cocoa-100 hover:border-turmeric-500 hover:bg-turmeric-50'
                  }`}
                >
                  <span className="block text-sm font-extrabold text-cocoa-900">{w}g</span>
                  <span className="mt-0.5 block text-xs font-bold text-saffron-600">
                    {formatPrice(priceForWeight(product.price, w))}
                  </span>
                </button>
              ))}
            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center justify-between">
              <h3 className="field-label !mb-0">Quantity</h3>
              <div className="flex items-center gap-1 rounded-full bg-cream-dark p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-white"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-extrabold text-cocoa-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-white"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Total + CTA */}
            <div className="mt-6 flex flex-col gap-4 border-t border-cocoa-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-cocoa-500">
                  Total
                </p>
                <p className="font-display text-3xl font-extrabold text-saffron-600">
                  {formatPrice(unitPrice * quantity)}
                </p>
              </div>
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="btn-primary flex-1 sm:flex-none"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.stock === 0 ? 'Out of stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
