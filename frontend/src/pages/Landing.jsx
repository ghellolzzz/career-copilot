import { Link } from 'react-router-dom';

const stats = [
  { label: 'Students supported', value: '12,400+' },
  { label: 'Applications tracked', value: '280k+' },
  { label: 'Resume checks run', value: '95k+' }
];

const features = [
  {
    title: 'Application Command Center',
    desc: 'Track every role, deadline, stage, and follow-up in one focused workspace.'
  },
  {
    title: 'Resume Check Bot',
    desc: 'Get strengths, weak spots, and concrete fixes so every revision is intentional.'
  },
  {
    title: 'Interview Drill Bot',
    desc: 'Practice role-specific interview questions with follow-ups and timed drills.'
  }
];

const steps = [
  'Upload your resume and define your target role.',
  'Track applications and maintain momentum with daily tasks.',
  'Practice interviews weekly and improve confidence before rounds.'
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary text-white flex items-center justify-center text-lg font-semibold">C</div>
            <div>
              <p className="font-semibold leading-5">Career Copilot</p>
              <p className="text-xs text-slate-500">Career clarity for students</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-100">
              Sign in
            </Link>
            <Link to="/signup" className="px-4 py-2 text-sm rounded-lg bg-primary text-white hover:bg-primary/90">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <p className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide">
                Built for internships and new-grad roles
              </p>
              <h1 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight">
                Replace career anxiety with a clear weekly system
              </h1>
              <p className="text-lg text-slate-600 max-w-xl">
                Career Copilot helps students track applications, improve resumes, and rehearse interviews with practical AI coaching.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/signup" className="px-5 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90">
                  Start free
                </Link>
                <Link to="/dashboard" className="px-5 py-3 rounded-lg border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100">
                  View dashboard
                </Link>
              </div>
              <p className="text-sm text-slate-500">No credit card required for free plan.</p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 p-4 bg-white">
                  <p className="text-xs text-slate-500">Applications this week</p>
                  <p className="text-3xl font-semibold mt-1">9</p>
                  <p className="text-xs text-emerald-600 mt-1">+3 from last week</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 bg-white">
                  <p className="text-xs text-slate-500">Resume score</p>
                  <p className="text-3xl font-semibold mt-1">84</p>
                  <p className="text-xs text-primary mt-1">2 suggested fixes</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 bg-white col-span-2">
                  <p className="text-xs text-slate-500 mb-2">Next interview drill</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">Backend Engineer Mock Round</p>
                      <p className="text-xs text-slate-500">10 questions, 20 minutes</p>
                    </div>
                    <button className="px-3 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-800">Practice</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((item) => (
              <div key={item.label} className="glass rounded-xl p-5">
                <p className="text-3xl font-semibold">{item.value}</p>
                <p className="text-sm text-slate-600 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500">Core product</p>
              <h2 className="text-2xl font-semibold">Everything you need for focused job prep</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((f) => (
              <article key={f.title} className="glass rounded-xl p-5">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-6">{f.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-5">
              <p className="text-sm text-slate-500 mb-2">How it works</p>
              <h3 className="text-xl font-semibold mb-4">Three-step weekly workflow</h3>
              <div className="space-y-3">
                {steps.map((s, i) => (
                  <div key={s} className="flex gap-3">
                    <div className="h-7 w-7 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center">
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-700 leading-6">{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-xl p-5">
              <p className="text-sm text-slate-500 mb-2">Pricing</p>
              <h3 className="text-xl font-semibold mb-4">Start free, upgrade when ready</h3>
              <div className="space-y-3 text-sm">
                <div className="rounded-lg border border-slate-200 p-4 bg-white">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Free</p>
                    <p className="text-slate-600">$0</p>
                  </div>
                  <p className="text-slate-600 mt-1">Tracker, checklist, dashboard, reminders.</p>
                </div>
                <div className="rounded-lg border border-slate-900 p-4 bg-slate-900 text-white">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Pro</p>
                    <p>$12/mo</p>
                  </div>
                  <p className="text-slate-200 mt-1">AI resume check + interview drill bot + unlimited sessions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h2 className="text-2xl font-semibold">Ready to apply with more confidence?</h2>
            <p className="text-slate-600 mt-2">Launch your career workflow in under 10 minutes.</p>
            <div className="flex justify-center gap-3 mt-5">
              <Link to="/signup" className="px-5 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90">
                Create free account
              </Link>
              <Link to="/login" className="px-5 py-3 rounded-lg border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100">
                I already have an account
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
