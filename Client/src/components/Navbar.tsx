import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutGrid, LogOut, Menu, ShoppingBag, Sparkles, User as UserIcon, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-full px-3 py-2 text-sm font-bold transition-colors ${
    isActive ? 'text-saffron-600' : 'text-cocoa-700 hover:text-saffron-600'
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const links = (
    <>
      <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)} end>
        Home
      </NavLink>
      <NavLink to="/products" className={navLinkClass} onClick={() => setOpen(false)}>
        Shop
      </NavLink>
      {user && (
        <NavLink to="/orders" className={navLinkClass} onClick={() => setOpen(false)}>
          My Orders
        </NavLink>
      )}
      {user?.role === 'admin' && (
        <NavLink to="/admin" className={navLinkClass} onClick={() => setOpen(false)}>
          Admin
        </NavLink>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa-100 bg-cream-light/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-cocoa-900"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 to-turmeric-500 text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Our<span className="text-saffron-600">Spices</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">{links}</div>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-turmeric-100 hover:text-saffron-600"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 animate-scale-in items-center justify-center rounded-full bg-spice-500 px-1 text-[11px] font-extrabold text-white">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="flex items-center gap-1.5 rounded-full bg-turmeric-100 px-3 py-1.5 text-xs font-bold text-cocoa-800">
                <UserIcon className="h-3.5 w-3.5" />
                {user.name.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa-600 transition-colors hover:bg-spice-50 hover:text-spice-500"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary hidden !px-5 !py-2 md:inline-flex">
              Login
            </Link>
          )}

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa-800 transition-colors hover:bg-turmeric-100 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="animate-fade-in border-t border-cocoa-100 bg-cream-light px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">{links}</div>
          <div className="mt-4 flex flex-col gap-2 border-t border-cocoa-100 pt-4">
            {user ? (
              <>
                <span className="px-3 text-sm font-bold text-cocoa-700">
                  Signed in as {user.name}
                </span>
                <button onClick={handleLogout} className="btn-secondary w-full">
                  <LogOut className="h-4 w-4" /> Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-primary w-full" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-secondary w-full"
                  onClick={() => setOpen(false)}
                >
                  <LayoutGrid className="h-4 w-4" /> Create account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
