const sample = [
  { company: 'Nebula Labs', role: 'SWE Intern', stage: 'In Review', progress: 60, due: '2025-07-14' },
  { company: 'Orbit Corp', role: 'Data Analyst', stage: 'In Progress', progress: 40, due: '2025-07-15' }
];

export default function Applications() {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-lg font-semibold">Applications</p>
        <button className="px-3 py-2 rounded-lg bg-primary text-white shadow-sm shadow-black/30 hover:bg-primary/90 text-sm">
          + Add application
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-slate-600">
            <tr>
              <th className="text-left py-2">Company</th>
              <th className="text-left">Role</th>
              <th className="text-left">Stage</th>
              <th className="text-left">Progress</th>
              <th className="text-left">Due</th>
            </tr>
          </thead>
          <tbody>
            {sample.map((row) => (
              <tr key={row.company} className="border-t border-slate-200">
                <td className="py-3">{row.company}</td>
                <td>{row.role}</td>
                <td>{row.stage}</td>
                <td>
                  <div className="w-32 h-2 bg-slate-800 rounded-full">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${row.progress}%` }} />
                  </div>
                </td>
                <td>{row.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
