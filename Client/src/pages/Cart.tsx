import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import { SmartImage } from '@/components/SmartImage';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/format';

const FREE_SHIPPING_THRESHOLD = 25;
const SHIPPING_FEE = 4.99;

export default function Cart() {
  const { items, count, total, updateQuantity, removeItem, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl animate-fade-in px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          subtitle="Looks like you haven't added any spices yet. Explore the pantry and stock up."
          action={
            <Link to="/products" className="btn-primary">
              Browse Spices <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
      </div>
    );
  }

  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = total + shipping;
  const progress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="mx-auto max-w-6xl animate-fade-in px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
          Your Cart
        </h1>
        <button
          onClick={clear}
          className="text-sm font-bold text-cocoa-400 transition-colors hover:text-spice-500"
        >
          Clear all
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.weight}`}
              className="flex gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-cocoa-100/60 transition-shadow hover:shadow-lift sm:p-5"
            >
              <SmartImage
                src={item.image}
                alt={`${item.name}, ${item.weight}g pack`}
                className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28"
              />
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/products/${item.productId}`}
                      className="font-display text-lg font-bold text-cocoa-900 transition-colors hover:text-saffron-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-cocoa-400">
                      {item.weight}g pack
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.weight)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-cocoa-300 transition-colors hover:bg-spice-50 hover:text-spice-500"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center gap-1 rounded-full bg-cream-dark p-1">
                    <button
                      onClick={() => updateQuantity(item.productId, item.weight, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-extrabold text-cocoa-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.weight, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-saffron-600">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                    <p className="text-xs text-cocoa-400">
                      {formatPrice(item.unitPrice)} each
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-cocoa-900">Order Summary</h2>

          <div className="mt-4 rounded-2xl bg-cream-dark/70 p-4">
            {shipping === 0 ? (
              <p className="text-xs font-bold text-emerald-600">
                You've unlocked free shipping!
              </p>
            ) : (
              <>
                <p className="text-xs font-semibold text-cocoa-600">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - total)} more for free shipping
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-turmeric-500 to-saffron-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </>
            )}
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa-500">
                Subtotal <span className="text-xs text-cocoa-300">({count} items)</span>
              </dt>
              <dd className="font-bold text-cocoa-900">{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cocoa-500">Shipping</dt>
              <dd className={`font-bold ${shipping === 0 ? 'text-emerald-600' : 'text-cocoa-900'}`}>
                {shipping === 0 ? 'Free' : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-cocoa-100 pt-3">
              <dt className="font-display text-base font-bold text-cocoa-900">Total</dt>
              <dd className="font-display text-2xl font-extrabold text-saffron-600">
                {formatPrice(grandTotal)}
              </dd>
            </div>
          </dl>

          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/products"
            className="mt-3 block text-center text-sm font-bold text-cocoa-500 transition-colors hover:text-saffron-600"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
