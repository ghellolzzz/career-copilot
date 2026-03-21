import { NavLink, Outlet } from 'react-router-dom';
import { LightningBoltIcon } from '../icons/LightningBoltIcon.jsx';

const nav = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/checklist', label: 'Checklist' },
  { to: '/bot/resume', label: 'Resume Bot', pro: true },
  { to: '/bot/interview', label: 'Interview Bot', pro: true },
  { to: '/settings', label: 'Settings' }
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <aside className="w-64 p-4 space-y-6 bg-white border-r border-slate-200">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary shadow-sm shadow-black/10">
            <LightningBoltIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-900">Career Copilot</p>
            <p className="text-xs text-slate-500">AI-guided calm</p>
          </div>
        </div>
        <nav className="space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-lg ${
                  isActive ? 'bg-primary/10 text-slate-900' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <span>{item.label}</span>
              {item.pro && <span className="text-xs text-primary font-semibold">PRO</span>}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-xl p-4 bg-white border border-slate-200">
          <p className="text-sm font-semibold text-slate-900">Upgrade to Pro</p>
          <p className="text-xs text-slate-500 mt-2">Unlock AI resume scans and interview drills.</p>
          <button className="mt-4 w-full py-2 bg-primary text-white rounded-lg shadow-sm shadow-black/10 hover:bg-primary/90">
            Upgrade
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
