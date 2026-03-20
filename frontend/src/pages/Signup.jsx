import AuthShell from '../components/AuthShell.jsx';

export default function Signup() {
  return (
    <AuthShell
      ctaLabel="Get started"
      title="Create your student account"
      subtitle="Start free and upgrade when you want AI-powered interview prep."
      footerText="Already have an account?"
      footerLink="Sign in"
      footerHref="/login"
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="fullName">
            Full name
          </label>
          <input
            id="fullName"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            placeholder="Your name"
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
          />
        </div>
        <button className="w-full py-2.5 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90 font-semibold">
          Create account
        </button>
      </form>
    </AuthShell>
  );
}
