import { Link } from 'react-router-dom';
import { CheckCircle2, Package } from 'lucide-react';

export default function OrderSuccess() {
  return (
    <div className="mx-auto flex max-w-lg animate-scale-in flex-col items-center px-4 py-20 text-center sm:py-28">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
        <CheckCircle2 className="h-11 w-11 text-emerald-600" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
        Order placed successfully!
      </h1>
      <p className="mt-3 leading-relaxed text-cocoa-500">
        Thank you for your purchase. We're already packing your spices — you can follow
        your order's status from the My Orders page.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/orders" className="btn-primary">
          <Package className="h-4 w-4" /> View my orders
        </Link>
        <Link to="/products" className="btn-secondary">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
