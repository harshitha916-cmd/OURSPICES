import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRoundPlus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isValidEmail } from '@/utils/format';
import { toast } from '@/utils/toast';

interface Errors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters';
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      toast('Account created — welcome to OurSpices!');
      navigate('/', { replace: true });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Registration failed', 'error');
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md animate-fade-in flex-col px-4 py-14 sm:py-20">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-turmeric-500 text-white shadow-lift">
          <UserRoundPlus className="h-7 w-7" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-cocoa-900">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-cocoa-500">
          Join OurSpices and start your flavor journey
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-5 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-cocoa-100/60 sm:p-8"
      >
        <div>
          <label className="field-label" htmlFor="reg-name">Full name</label>
          <input
            id="reg-name"
            autoComplete="name"
            value={form.name}
            onChange={set('name')}
            placeholder="Asha Patel"
            className={`input-field ${errors.name ? '!border-spice-500' : ''}`}
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
            placeholder="you@example.com"
            className={`input-field ${errors.email ? '!border-spice-500' : ''}`}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set('password')}
            placeholder="At least 6 characters"
            className={`input-field ${errors.password ? '!border-spice-500' : ''}`}
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="reg-confirm">Confirm password</label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={set('confirm')}
            placeholder="Repeat your password"
            className={`input-field ${errors.confirm ? '!border-spice-500' : ''}`}
          />
          {errors.confirm && <p className="field-error">{errors.confirm}</p>}
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
        <p className="text-center text-sm text-cocoa-500">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-saffron-600 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
