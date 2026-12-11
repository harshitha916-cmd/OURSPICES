import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Sparkles, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-cocoa-900 text-cocoa-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 to-turmeric-500 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold text-cream-light">
              Our<span className="text-turmeric-500">Spices</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-cocoa-100/70">
            Single-origin spices milled in small batches and shipped fresh from the farm
            to your kitchen.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cocoa-700 text-cocoa-100 transition-all hover:-translate-y-0.5 hover:bg-saffron-500"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-turmeric-500">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {['Whole Spices', 'Ground Spices', 'Masalas', 'Seeds'].map((c) => (
              <li key={c}>
                <Link
                  to={`/products?category=${encodeURIComponent(c)}`}
                  className="text-cocoa-100/80 transition-colors hover:text-turmeric-400"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-turmeric-500">
            Company
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/" className="text-cocoa-100/80 transition-colors hover:text-turmeric-400">Home</Link></li>
            <li><Link to="/products" className="text-cocoa-100/80 transition-colors hover:text-turmeric-400">All Products</Link></li>
            <li><Link to="/orders" className="text-cocoa-100/80 transition-colors hover:text-turmeric-400">My Orders</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-turmeric-500">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-cocoa-100/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" />
              21 Harvest Lane, Kochi, India
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-saffron-500" />
              hello@ourspices.com
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cocoa-700/60 py-5 text-center text-xs text-cocoa-100/60">
        © {new Date().getFullYear()} OurSpices. All rights reserved.
      </div>
    </footer>
  );
}
