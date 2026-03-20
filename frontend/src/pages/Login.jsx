import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900">
      <div className="glass p-8 rounded-2xl w-full max-w-md space-y-6">
        <div>
          <p className="text-2xl font-semibold">Welcome back</p>
          <p className="text-sm text-slate-600">Log in to your career copilot</p>
        </div>
        <form className="space-y-4">
          <input className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2" placeholder="Email" />
          <input
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2"
            placeholder="Password"
            type="password"
          />
          <button className="w-full py-2 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90">
            Log in
          </button>
        </form>
        <p className="text-sm text-slate-600">
          No account?{' '}
          <Link to="/signup" className="text-primary">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
