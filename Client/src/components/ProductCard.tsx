import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatPrice } from '@/utils/format';
import { SmartImage } from '@/components/SmartImage';
import type { Product } from '@/services/api';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-cocoa-100/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-dark">
        <SmartImage
          src={product.image}
          alt={`${product.name} — ${product.category} from ${product.origin}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-cream-light/95 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-cocoa-700 shadow-soft">
          {product.category}
        </span>
        {product.stock < 20 && (
          <span className="absolute right-3 top-3 rounded-full bg-spice-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-soft">
            Low stock
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-1 text-turmeric-600">
          <Star className="h-4 w-4 fill-turmeric-500 text-turmeric-500" />
          <span className="text-xs font-extrabold text-cocoa-700">
            {product.rating ? product.rating.toFixed(1) : 'New'}
          </span>
          <span className="text-xs font-medium text-cocoa-300">
            ({product.reviews})
          </span>
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-cocoa-900">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-cocoa-500">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-extrabold text-saffron-600">
            {formatPrice(product.price)}
            <span className="text-xs font-semibold text-cocoa-300"> / 100g</span>
          </span>
          <span className="rounded-full bg-turmeric-100 px-4 py-2 text-xs font-extrabold text-cocoa-800 transition-all duration-200 group-hover:bg-saffron-500 group-hover:text-white">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}
