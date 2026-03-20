const qs = [
  { q: 'Walk me through your favorite project.', f: 'Why was it challenging?' },
  { q: 'How do you debug a flaky test?', f: 'Tell me about tooling you use.' },
  { q: 'Describe a time you prioritized tasks.', f: 'What trade-offs did you make?' }
];

export default function InterviewBot() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold">Interview Drill Bot</p>
          <p className="text-sm text-slate-400">Pick a role and practice timed Q&A with AI-generated prompts.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm">
            <option>Software Engineer</option>
            <option>Data Analyst</option>
          </select>
          <button className="px-4 py-2 rounded-lg bg-primary text-white shadow-sm shadow-black/30 hover:bg-primary/90 text-sm">
            Generate set
          </button>
        </div>
      </div>
      <div className="glass rounded-xl p-5 space-y-3">
        {qs.map((item, idx) => (
          <div key={item.q} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-sm text-slate-900">
              {idx + 1}. {item.q}
            </p>
            <p className="text-xs text-slate-600 mt-1">Follow-up: {item.f}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
