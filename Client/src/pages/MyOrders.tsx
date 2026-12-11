import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PackageSearch } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import Spinner from '@/components/Spinner';
import { SmartImage } from '@/components/SmartImage';
import { useAuth } from '@/context/AuthContext';
import { formatDate, formatPrice } from '@/utils/format';
import { getMyOrders, type Order, type OrderStatus } from '@/services/api';

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: 'bg-turmeric-100 text-cocoa-800',
  Shipped: 'bg-sky-100 text-sky-800',
  Delivered: 'bg-emerald-100 text-emerald-700',
};

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getMyOrders(user.id).then((list) => {
      setOrders(list);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <Spinner fullPage />;

  return (
    <div className="mx-auto max-w-4xl animate-fade-in px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
        My Orders
      </h1>
      <p className="mt-2 text-sm text-cocoa-500 sm:text-base">
        Track every spice delivery, from our farm to your door.
      </p>

      {orders.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={PackageSearch}
            title="No orders yet"
            subtitle="When you place your first order, it will show up here with its live status."
            action={
              <Link to="/products" className="btn-primary">
                Start shopping
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-cocoa-100/60 transition-shadow hover:shadow-lift sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold text-cocoa-900">
                    {order.id}
                  </p>
                  <p className="text-xs text-cocoa-400">
                    Placed {formatDate(order.date)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${STATUS_STYLES[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {order.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.weight}`}
                    className="flex items-center gap-3 rounded-2xl bg-cream-dark/60 p-2.5 pr-4"
                  >
                    <SmartImage
                      src={item.image}
                      alt={`${item.name}, ${item.weight}g pack`}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-cocoa-900">{item.name}</p>
                      <p className="text-xs text-cocoa-500">
                        {item.weight}g × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-cocoa-100 pt-4">
                <span className="text-sm text-cocoa-500">
                  Shipping to {order.city}, {order.zip}
                </span>
                <span className="flex items-center gap-1 font-extrabold text-saffron-600">
                  {formatPrice(order.total)}
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
