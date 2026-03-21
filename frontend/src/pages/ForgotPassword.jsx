import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen auth-bg text-slate-900 flex items-center">
      <div className="max-w-lg mx-auto w-full px-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl shadow-slate-900/5 space-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-primary">Account recovery</p>
            <h1 className="text-3xl font-semibold tracking-tight mt-1">Reset your password</h1>
            <p className="text-sm text-slate-600 mt-2">Enter your email and we will send you a reset link.</p>
          </div>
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
            <button className="w-full py-2.5 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90 font-semibold">
              Send reset link
            </button>
          </form>
          <p className="text-sm text-slate-600">
            Remembered your password?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
