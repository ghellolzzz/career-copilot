export default function ProgressBar({ percent }) {
  return (
    <div className="w-full">
      <div className="h-2 rounded-full bg-slate-800">
        <div className="h-2 rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-xs text-slate-400 mt-1">{percent}% complete</p>
    </div>
  );
}
