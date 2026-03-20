import { Link } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';

export default function Login() {
  return (
    <AuthShell
      ctaLabel="Welcome back"
      title="Sign in to your workspace"
      subtitle="Continue your weekly application and interview workflow."
      footerText="New here?"
      footerLink="Create account"
      footerHref="/signup"
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="you@university.edu"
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
          />
        </div>
        <button className="w-full py-2.5 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90 font-semibold">
          Sign in
        </button>
      </form>
    </AuthShell>
  );
}
