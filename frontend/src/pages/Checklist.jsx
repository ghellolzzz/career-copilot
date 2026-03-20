const items = [
  { id: 1, title: '1-page resume', tip: 'Keep to one page; highlight impact with metrics.' },
  { id: 2, title: 'Summary statement', tip: 'Role + tools + impact in 2 lines.' },
  { id: 3, title: 'Projects with metrics', tip: '2–3 bullets each: action + tech + result.' }
];

export default function Checklist() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold">Resume Checklist</p>
          <p className="text-sm text-slate-400">Mark items done and note edits to keep anxiety low.</p>
        </div>
        <a className="text-sm text-accent underline" href="/bot/resume">
          Run AI Resume Check →
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.id} className="glass rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{item.title}</p>
              <input type="checkbox" className="h-4 w-4 accent-primary" />
            </div>
            <p className="text-sm text-slate-600 mt-2">{item.tip}</p>
            <textarea
              className="mt-3 w-full bg-white border border-slate-200 rounded-lg p-2 text-sm"
              placeholder="Notes or links..."
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
