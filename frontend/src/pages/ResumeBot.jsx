import { useEffect, useMemo, useState } from 'react';
import { fetchResumeAnalyses, uploadResume } from '../lib/resumeApi.js';

export default function ResumeBot() {
  const [file, setFile] = useState(null);
  const [analyses, setAnalyses] = useState([]);
  const [status, setStatus] = useState({ loading: true, uploading: false, error: '' });

  async function loadHistory() {
    setStatus((prev) => ({ ...prev, loading: true, error: '' }));
    try {
      const data = await fetchResumeAnalyses();
      setAnalyses(Array.isArray(data) ? data : []);
      setStatus((prev) => ({ ...prev, loading: false }));
    } catch (err) {
      setStatus((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function handleUpload(event) {
    event.preventDefault();
    if (!file) {
      setStatus((prev) => ({ ...prev, error: 'Please choose a PDF file first.' }));
      return;
    }

    setStatus((prev) => ({ ...prev, uploading: true, error: '' }));
    try {
      const result = await uploadResume(file);
      if (result?.analysis) {
        setAnalyses((prev) => [result.analysis, ...prev]);
      }
      setFile(null);
      setStatus((prev) => ({ ...prev, uploading: false }));
    } catch (err) {
      setStatus((prev) => ({ ...prev, uploading: false, error: err.message }));
    }
  }

  const latestAnalysis = useMemo(() => analyses[0] || null, [analyses]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold">AI Resume Check</p>
          <p className="text-sm text-slate-600">Upload a PDF to get strengths, risks, and top fixes.</p>
        </div>
      </div>

      <form className="glass rounded-xl p-5 space-y-3" onSubmit={handleUpload}>
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <input
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-sm"
            type="file"
            accept=".pdf,application/pdf"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
          <button
            className="px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60"
            type="submit"
            disabled={status.uploading}
          >
            {status.uploading ? 'Analyzing...' : 'Upload and analyze'}
          </button>
        </div>
        {status.error ? <p className="text-sm text-red-600">{status.error}</p> : null}
      </form>

      {status.loading ? <p className="text-sm text-slate-600">Loading analysis history...</p> : null}

      {latestAnalysis ? (
        <div className="glass rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <List title="Strengths" items={latestAnalysis.strengths} color="text-emerald-700" />
          <List title="Weaknesses" items={latestAnalysis.weaknesses} color="text-amber-700" />
          <List title="Top Fixes" items={latestAnalysis.suggestions} color="text-primary" />
        </div>
      ) : !status.loading ? (
        <div className="glass rounded-xl p-5">
          <p className="text-sm text-slate-600">No resume analysis yet. Upload your first resume PDF.</p>
        </div>
      ) : null}

      {analyses.length > 0 ? (
        <div className="glass rounded-xl p-5">
          <p className="text-sm font-semibold text-slate-900 mb-3">Recent analyses</p>
          <div className="space-y-2">
            {analyses.slice(0, 5).map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between text-sm">
                  <p className="font-medium text-slate-800">Score: {item.score ?? 'N/A'}</p>
                  <p className="text-slate-500">{new Date(item.created_at).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function List({ title, items = [], color }) {
  return (
    <div>
      <p className="text-sm uppercase tracking-wide text-slate-600">{title}</p>
      {items.length === 0 ? <p className="text-sm text-slate-500 mt-2">No items yet.</p> : null}
      <ul className={`mt-2 space-y-2 text-sm ${color}`}>
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
