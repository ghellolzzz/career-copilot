import { Link } from 'react-router-dom';

const bullets = ['Track every application deadline', 'Get AI resume feedback fast', 'Practice interview drills weekly'];

export default function AuthShell({ title, subtitle, ctaLabel, footerText, footerLink, footerHref, children }) {
  return (
    <div className="min-h-screen auth-bg text-slate-900">
      <div className="min-h-screen max-w-6xl mx-auto px-6 py-8 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
          <section className="hidden lg:flex bg-slate-900 text-white p-10 flex-col justify-between relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#60a5fa,transparent_35%)]" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Career Copilot</p>
              <h2 className="text-3xl font-semibold leading-tight mt-3">Make job prep feel clear, structured, and doable.</h2>
              <p className="text-sm text-slate-300 mt-4">
                Built for students navigating internships and new-grad recruiting.
              </p>
            </div>
            <div className="relative space-y-3">
              {bullets.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 md:p-10 lg:p-12">
            <div className="max-w-md mx-auto space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-primary">{ctaLabel}</p>
                <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                <p className="text-sm text-slate-600">{subtitle}</p>
              </div>
              {children}
              <p className="text-sm text-slate-600">
                {footerText}{' '}
                <Link to={footerHref} className="text-primary font-semibold hover:underline">
                  {footerLink}
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
