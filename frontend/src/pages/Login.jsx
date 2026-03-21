import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { loginUser } from '../lib/authApi.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ error: '', loading: false });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ error: '', loading: true });
    try {
      const data = await loginUser(form);
      if (data?.session?.access_token) {
        localStorage.setItem('access_token', data.session.access_token);
      }
      navigate('/dashboard');
    } catch (err) {
      setStatus({ error: err.message, loading: false });
      return;
    }
    setStatus({ error: '', loading: false });
  }

  return (
    <AuthShell
      ctaLabel="Welcome back"
      title="Sign in to your workspace"
      subtitle="Continue your weekly application and interview workflow."
      footerText="New here?"
      footerLink="Create account"
      footerHref="/signup"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="you@university.edu"
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <Link to="/forgot" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="Enter password"
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
        </div>
        {status.error ? <p className="text-sm text-red-600">{status.error}</p> : null}
        <button
          className="w-full py-2.5 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90 font-semibold disabled:opacity-60"
          type="submit"
          disabled={status.loading}
        >
          {status.loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </AuthShell>
  );
}
