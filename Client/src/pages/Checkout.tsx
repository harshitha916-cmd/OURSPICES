import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ShoppingBag } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import Spinner from '@/components/Spinner';
import { SmartImage } from '@/components/SmartImage';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { createOrder, type ShippingForm } from '@/services/api';
import { formatPrice, isValidEmail } from '@/utils/format';
import { toast } from '@/utils/toast';
import type { LucideIcon } from 'lucide-react';

type Errors = Partial<Record<keyof ShippingForm | 'email', string>>;

export default function Checkout() {
  const { user } = useAuth();
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState<ShippingForm>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    zip: '',
  });

  const SHIPPING_FEE = 4.99;
  const shipping = total >= 25 ? 0 : SHIPPING_FEE;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl animate-fade-in px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out"
          subtitle="Your cart is empty. Add some spices first, then come back here."
          action={
            <Link to="/products" className="btn-primary">
              Browse Spices
            </Link>
          }
        />
      </div>
    );
  }

  const set = (key: keyof ShippingForm) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (form.fullName.trim().length < 3) next.fullName = 'Please enter your full name';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (!/^[\d\s+()-]{7,}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number';
    if (form.address.trim().length < 5) next.address = 'Enter your street address';
    if (form.city.trim().length < 2) next.city = 'Enter your city';
    if (!/^[A-Za-z0-9\s-]{4,10}$/.test(form.zip.trim()))
      next.zip = 'Enter a valid ZIP / postal code';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !user) return;
    setSubmitting(true);
    try {
      await createOrder(
        user,
        form,
        items.map((i) => ({ ...i })),
        grandTotal
      );
      clear();
      navigate('/order-success');
    } catch {
      toast('Something went wrong placing your order. Please try again.', 'error');
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl animate-fade-in px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Address form */}
        <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60 sm:p-8">
          <h2 className="font-display text-xl font-bold text-cocoa-900">
            Shipping Address
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field
              label="Full name"
              value={form.fullName}
              onChange={set('fullName')}
              error={errors.fullName}
              placeholder="Asha Patel"
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              placeholder="you@example.com"
            />
            <Field
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              error={errors.phone}
              placeholder="+1 555 000 1234"
            />
            <Field
              label="ZIP / Postal code"
              value={form.zip}
              onChange={set('zip')}
              error={errors.zip}
              placeholder="78701"
            />
            <div className="sm:col-span-2">
              <Field
                label="Street address"
                value={form.address}
                onChange={set('address')}
                error={errors.address}
                placeholder="12 Rosewood Lane, Apt 4"
              />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="City"
                value={form.city}
                onChange={set('city')}
                error={errors.city}
                placeholder="Austin"
              />
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-cocoa-900">
            Order Summary
          </h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.weight}`}
                className="flex items-center gap-3"
              >
                <div className="relative shrink-0">
                  <SmartImage
                    src={item.image}
                    alt={`${item.name}, ${item.weight}g pack`}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-cocoa-800 text-[10px] font-extrabold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-cocoa-900">{item.name}</p>
                  <p className="text-xs text-cocoa-400">{item.weight}g pack</p>
                </div>
                <span className="text-sm font-extrabold text-cocoa-900">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-cocoa-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa-500">Subtotal</dt>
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
          <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full">
            {submitting ? (
              <>
                <Spinner /> Placing order...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Place Order
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-cocoa-400">
            This is a demo checkout — no payment is processed.
          </p>
        </aside>
      </form>
    </div>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  const { label, error, ...inputProps } = props;
  return (
    <div>
      <label className="field-label">{label}</label>
      <input
        {...inputProps}
        className={`input-field ${error ? '!border-spice-500 focus:!ring-spice-100' : ''}`}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
