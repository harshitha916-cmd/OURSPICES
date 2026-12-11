import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { KeyRound, Mail } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isValidEmail } from '@/utils/format';
import { toast } from '@/utils/toast';
import { showDemoCredentials } from '@/services/api';

interface Errors {
  email?: string;
  password?: string;
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const from = (location.state as { from?: string } | null)?.from ?? '/';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!isValidEmail(email)) next.email = 'Enter a valid email address';
    if (password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await login(email, password);
      toast('Welcome back!');
      navigate(from, { replace: true });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Login failed', 'error');
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md animate-fade-in flex-col px-4 py-14 sm:py-20">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-turmeric-500 text-white shadow-lift">
          <Mail className="h-7 w-7" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-cocoa-900">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-cocoa-500">
          Sign in to your account to continue
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-5 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60 sm:p-8"
      >
        <div>
          <label className="field-label" htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((er) => ({ ...er, email: undefined }));
            }}
            placeholder="you@example.com"
            className={`input-field ${errors.email ? '!border-spice-500' : ''}`}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((er) => ({ ...er, password: undefined }));
            }}
            placeholder="••••••••"
            className={`input-field ${errors.password ? '!border-spice-500' : ''}`}
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          <KeyRound className="h-4 w-4" />
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
        <p className="text-center text-sm text-cocoa-500">
          New to OurSpices?{' '}
          <Link to="/register" className="font-bold text-saffron-600 hover:underline">
            Create an account
          </Link>
        </p>
        <div className="rounded-2xl bg-cream-dark/70 p-4 text-center">
          <p className="text-xs font-semibold text-cocoa-600">
            Demo accounts — admin@ourspices.com / admin123 (admin), demo@ourspices.com /
            demo123 (customer)
          </p>
          <button
            type="button"
            onClick={showDemoCredentials}
            className="mt-1 text-xs font-bold text-saffron-600 hover:underline"
          >
            Copy reminder
          </button>
        </div>
      </form>
    </div>
  );
}
