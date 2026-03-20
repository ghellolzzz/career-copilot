import { useState } from 'react';

export default function ResumeBot() {
  const [analysis] = useState({
    strengths: ['Clear project impact', 'Relevant tech stack', 'Concise bullets'],
    weaknesses: ['No metrics for internships', 'Education buried', 'Missing links to work'],
    suggestions: ['Add metrics to top 2 bullets', 'Move education above experience', 'Link to portfolio']
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold">AI Resume Check</p>
          <p className="text-sm text-slate-600">Upload PDF to see strengths and risks. Pro feature.</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-white shadow-sm shadow-black/30 hover:bg-primary/90 text-sm">
          Upload PDF
        </button>
      </div>
      <div className="glass rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <List title="Strengths" items={analysis.strengths} color="text-emerald-600" />
        <List title="Risks" items={analysis.weaknesses} color="text-amber-600" />
        <List title="Top Fixes" items={analysis.suggestions} color="text-primary" />
      </div>
    </div>
  );
}

function List({ title, items, color }) {
  return (
    <div>
      <p className="text-sm uppercase tracking-wide text-slate-600">{title}</p>
      <ul className={`mt-2 space-y-2 text-sm ${color}`}>
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}
