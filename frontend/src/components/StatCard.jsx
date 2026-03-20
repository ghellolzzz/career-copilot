export default function StatCard({ label, value, delta }) {
  return (
    <div className="glass rounded-xl p-4">
      <p className="text-sm text-slate-600">{label}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-3xl font-semibold">{value}</p>
        <span className="text-xs text-primary">{delta}</span>
      </div>
    </div>
  );
}
