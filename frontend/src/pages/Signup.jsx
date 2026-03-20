import { useState } from 'react';
import AuthShell from '../components/AuthShell.jsx';
import { signupUser } from '../lib/authApi.js';

export default function Signup() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [status, setStatus] = useState({ error: '', success: '', loading: false });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ error: '', success: '', loading: true });

    if (form.password !== form.confirmPassword) {
      setStatus({ error: 'Password does not match.', success: '', loading: false });
      return;
    }

    try {
      await signupUser({
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword
      });
      setStatus({
        error: '',
        success: 'Account created. You can now sign in.',
        loading: false
      });
      setForm({ fullName: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setStatus({ error: err.message, success: '', loading: false });
    }
  }

  return (
    <AuthShell
      ctaLabel="Get started"
      title="Create your student account"
      subtitle="Start free and upgrade when you want AI-powered interview prep."
      footerText="Already have an account?"
      footerLink="Sign in"
      footerHref="/login"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="fullName">
            Full name
          </label>
          <input
            id="fullName"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="Your name"
            value={form.fullName}
            onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
            required
          />
        </div>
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
          <label className="text-sm font-medium text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="Create password"
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="confirmPassword">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="Confirm password"
            type="password"
            value={form.confirmPassword}
            onChange={(event) => setForm((prev) => ({ ...prev, confirmPassword: event.target.value }))}
            required
          />
        </div>
        {status.error ? <p className="text-sm text-red-600">{status.error}</p> : null}
        {status.success ? <p className="text-sm text-emerald-600">{status.success}</p> : null}
        <button
          className="w-full py-2.5 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90 font-semibold disabled:opacity-60"
          type="submit"
          disabled={status.loading}
        >
          {status.loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  );
}
