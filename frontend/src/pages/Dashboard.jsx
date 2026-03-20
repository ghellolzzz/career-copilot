import StatCard from '../components/StatCard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

const tasks = [
  { label: 'Completed', value: 16, delta: '+20%' },
  { label: 'In Progress', value: 8, delta: '+5%' },
  { label: 'In Review', value: 5, delta: '-10%' },
  { label: 'Overdue', value: 4, delta: '-5%' }
];

const deadlines = [
  { company: 'Nebula Labs', role: 'SWE Intern', due: 'Jul 14', status: 'In Review' },
  { company: 'Orbit Corp', role: 'Data Analyst', due: 'Jul 15', status: 'Applied' },
  { company: 'Atlas Systems', role: 'Product Intern', due: 'Jul 18', status: 'To Apply' }
];

const recent = [
  { company: 'Nova Health', role: 'ML Intern', stage: 'Phone Screen', updated: 'Today' },
  { company: 'Bluefin', role: 'Backend Intern', stage: 'Applied', updated: 'Yesterday' },
  { company: 'Helio', role: 'Data Intern', stage: 'Drafting', updated: '2d ago' }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">You&apos;re on track</p>
          <h1 className="text-2xl font-semibold text-slate-900">Career dashboard</h1>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm shadow-sm shadow-black/10 hover:bg-primary/90">
          + Add application
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {tasks.map((t) => (
          <StatCard key={t.label} label={t.label} value={t.value} delta={t.delta} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-600">Progress Summary</p>
            <p className="text-sm text-slate-500">Week of Jul 14</p>
          </div>
          <div className="flex items-center gap-4">
            <ProgressBar percent={72} />
            <div>
              <p className="text-3xl font-semibold">72%</p>
              <p className="text-xs text-slate-500">Application workflow complete</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <p className="text-sm text-slate-600 mb-2">Today&apos;s 3 tasks</p>
          <ul className="space-y-3 text-sm text-slate-800">
            <li>• Apply to 2 roles before 5pm</li>
            <li>• Update resume summary with metrics</li>
            <li>• Send follow-up email to recruiter</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-800">Upcoming deadlines</p>
            <p className="text-xs text-slate-500">Next 7 days</p>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            {deadlines.map((d) => (
              <div key={d.company} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{d.company}</p>
                  <p className="text-xs text-slate-600">{d.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-800">{d.due}</p>
                  <p className="text-xs text-primary">{d.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-800">Recent activity</p>
            <p className="text-xs text-slate-500">Last 3 updates</p>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            {recent.map((r) => (
              <div key={r.company} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{r.company}</p>
                  <p className="text-xs text-slate-600">{r.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-800">{r.stage}</p>
                  <p className="text-xs text-slate-500">{r.updated}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
