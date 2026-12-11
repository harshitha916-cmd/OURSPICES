import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, Leaf, Sparkles, Star, Truck } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import Spinner from '@/components/Spinner';
import { SmartImage } from '@/components/SmartImage';
import { CATEGORIES, getProducts, type Product } from '@/services/api';
import { useEffect, useState } from 'react';

const CATEGORY_ICONS = [Leaf, Flame, Sparkles, Award];

const categoryImages: Record<string, string> = {
  'Whole Spices':
    'https://images.pexels.com/photos/14381804/pexels-photo-14381804.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  'Ground Spices':
    'https://images.pexels.com/photos/6104651/pexels-photo-6104651.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  Masalas:
    'https://images.pexels.com/photos/31280796/pexels-photo-31280796.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  Seeds:
    'https://images.pexels.com/photos/10487762/pexels-photo-10487762.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
};

const heroImage =
  'https://images.pexels.com/photos/5504603/pexels-photo-5504603.jpeg?auto=compress&cs=tinysrgb&w=1200';

const whyUs = [
  {
    icon: Leaf,
    title: '100% Natural',
    text: 'No fillers, no additives, no anti-caking agents. Just pure, single-origin spices.',
  },
  {
    icon: Sparkles,
    title: 'Always Fresh',
    text: 'Small-batch milling every week means the oils are still bright when they reach you.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    text: 'Free shipping over $25. Orders packed the same day and delivered in 2–4 days.',
  },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((all) => {
      setProducts(all.filter((p) => p.rating >= 4.8).slice(0, 4));
      setLoading(false);
    });
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="max-w-xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-turmeric-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-cocoa-700">
              <Star className="h-3.5 w-3.5 fill-saffron-500 text-saffron-500" />
              Farm to table spices
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-cocoa-900 sm:text-5xl lg:text-6xl">
              Pure Spices,{' '}
              <span className="bg-gradient-to-r from-saffron-600 via-saffron-500 to-turmeric-600 bg-clip-text text-transparent">
                Straight From the Farm
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-cocoa-500 sm:text-lg">
              Hand-harvested, small-batch and shipped within days of milling — discover
              spices that taste the way nature intended.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products?category=Masalas" className="btn-secondary">
                Explore Masalas
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm font-bold text-cocoa-600">
              <div>
                <span className="block font-display text-2xl font-extrabold text-saffron-600">15+</span>
                Spice varieties
              </div>
              <div className="h-8 w-px bg-cocoa-100" />
              <div>
                <span className="block font-display text-2xl font-extrabold text-saffron-600">2k+</span>
                Happy kitchens
              </div>
              <div className="h-8 w-px bg-cocoa-100" />
              <div>
                <span className="block font-display text-2xl font-extrabold text-saffron-600">4.9★</span>
                Average rating
              </div>
            </div>
          </div>
          <div className="relative mt-12 lg:mt-0">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-turmeric-100 via-cream-dark to-saffron-100 blur-2xl" />
            <SmartImage
              src={heroImage}
              alt="Colorful mounds of fresh spices at a market stall"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:left-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <Leaf className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-cocoa-900">100% Natural</p>
                <p className="text-xs text-cocoa-500">Nothing but the spice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-2 text-sm text-cocoa-500 sm:text-base">
              From whole pods to signature house blends.
            </p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((category, i) => {
            const Icon = CATEGORY_ICONS[i];
            return (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group relative overflow-hidden rounded-3xl shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <SmartImage
                  src={categoryImages[category]}
                  alt={`${category} category — assortment of spices`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/80 via-cocoa-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 sm:p-5">
                  <div>
                    <Icon className="h-5 w-5 text-turmeric-500" />
                    <h3 className="mt-1 font-display text-base font-bold text-cream-light sm:text-lg">
                      {category}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-light/20 text-cream-light backdrop-blur transition-all group-hover:bg-saffron-500">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-cream-dark/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-sm text-cocoa-500 sm:text-base">
                Our most-loved spices, rated by home cooks everywhere.
              </p>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-extrabold text-saffron-600 hover:text-saffron-700"
            >
              View all
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          {loading ? (
            <Spinner fullPage />
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-cocoa-500 sm:text-base">
            We are farmers first, spice merchants second. That changes everything about
            the way your food tastes.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {whyUs.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-3xl bg-white p-8 text-center shadow-soft ring-1 ring-cocoa-100/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-turmeric-100 to-saffron-100 text-saffron-600 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-8 w-8" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-cocoa-900">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cocoa-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-spice-500 via-spice-600 to-cocoa-800 px-6 py-14 text-center shadow-lift sm:px-12">
          <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-turmeric-500/20 blur-2xl" />
          <div className="absolute -bottom-12 -right-8 h-52 w-52 rounded-full bg-saffron-500/25 blur-2xl" />
          <h2 className="relative font-display text-3xl font-extrabold text-cream-light sm:text-4xl">
            Taste the difference freshness makes
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-cream-light/80 sm:text-base">
            Free shipping on your first order over $25 — and a spice guide with every
            purchase.
          </p>
          <Link to="/products" className="btn-primary relative mt-8 !bg-turmeric-500 !text-cocoa-900 hover:!bg-turmeric-400">
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
