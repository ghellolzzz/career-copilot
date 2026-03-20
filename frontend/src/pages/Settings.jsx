export default function Settings() {
  return (
    <div className="glass rounded-xl p-5 space-y-4">
      <p className="text-xl font-semibold">Settings</p>
      <div className="space-y-2">
        <p className="text-sm text-slate-600">Plan</p>
        <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div>
            <p className="font-semibold">Pro</p>
            <p className="text-xs text-slate-600">AI resume scans and interview drills</p>
          </div>
          <button className="px-3 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-100">Manage billing</button>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm text-slate-600">Notifications</p>
        <label className="flex items-center gap-2 text-sm text-slate-800">
          <input type="checkbox" className="accent-primary" /> Email reminders for deadlines
        </label>
      </div>
    </div>
  );
}
