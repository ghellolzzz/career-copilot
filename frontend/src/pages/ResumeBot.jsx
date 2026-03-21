import { useEffect, useMemo, useState } from 'react';
import { fetchResumeAnalyses, uploadResume } from '../lib/resumeApi.js';

const loadingSteps = [
  'Reading resume sections...',
  'Scoring hiring readiness...',
  'Checking ATS keyword coverage...',
  'Generating high-impact fixes...'
];

const scoreLabels = [
  { key: 'impact', label: 'Impact' },
  { key: 'clarity', label: 'Clarity' },
  { key: 'ats', label: 'ATS Fit' },
  { key: 'structure', label: 'Structure' },
  { key: 'skills', label: 'Skills' }
];

const defaultBuilder = {
  template: 'Harvard',
  fullName: '',
  email: '',
  phone: '',
  linkedin: '',
  location: '',
  summary: '',
  education: '',
  experience: '',
  projects: '',
  skills: ''
};

export default function ResumeBot() {
  const [tab, setTab] = useState('analyzer');
  const [file, setFile] = useState(null);
  const [analyses, setAnalyses] = useState([]);
  const [status, setStatus] = useState({ loading: true, uploading: false, error: '', copied: false });
  const [stepIndex, setStepIndex] = useState(0);
  const [builder, setBuilder] = useState(defaultBuilder);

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

  useEffect(() => {
    if (!status.uploading) return undefined;
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % loadingSteps.length);
    }, 1400);
    return () => clearInterval(interval);
  }, [status.uploading]);

  async function handleUpload(event) {
    event.preventDefault();
    if (!file) {
      setStatus((prev) => ({ ...prev, error: 'Please choose a PDF file first.' }));
      return;
    }

    setStepIndex(0);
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
  const details = latestAnalysis?.model_metadata?.details || {};
  const readiness = details?.overall_readiness ?? latestAnalysis?.score ?? null;

  const builderText = useMemo(() => formatBuilderText(builder), [builder]);

  async function copyBuilderTemplate() {
    try {
      await navigator.clipboard.writeText(builderText);
      setStatus((prev) => ({ ...prev, copied: true }));
      setTimeout(() => setStatus((prev) => ({ ...prev, copied: false })), 1800);
    } catch (_err) {
      setStatus((prev) => ({ ...prev, error: 'Could not copy text to clipboard.' }));
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold">Resume Intelligence Studio</p>
          <p className="text-sm text-slate-600">Analyzer for hiring readiness + Harvard-style builder in one place.</p>
        </div>
      </div>

      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
        <button
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${
            tab === 'analyzer' ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'
          }`}
          onClick={() => setTab('analyzer')}
          type="button"
        >
          Analyzer
        </button>
        <button
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${
            tab === 'builder' ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'
          }`}
          onClick={() => setTab('builder')}
          type="button"
        >
          Resume Builder
        </button>
      </div>

      {tab === 'analyzer' ? (
        <>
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
            {status.uploading ? (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-primary animate-pulse" style={{ width: `${((stepIndex + 1) / loadingSteps.length) * 100}%` }} />
                </div>
                <p className="text-sm text-slate-700">{loadingSteps[stepIndex]}</p>
              </div>
            ) : null}
            {status.error ? <p className="text-sm text-red-600">{status.error}</p> : null}
          </form>

          {status.loading ? <p className="text-sm text-slate-600">Loading analysis history...</p> : null}

          {latestAnalysis ? (
            <div className="space-y-4">
              <div className="glass rounded-xl p-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Hiring readiness</p>
                    <p className="text-3xl font-semibold text-slate-900">{readiness ?? 'N/A'}</p>
                    <p className="text-sm text-slate-600 mt-1">{details.executive_summary || 'No executive summary yet.'}</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3 py-1 text-sm font-semibold">
                    {details.hiring_bar || 'Near Bar'}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
                  {scoreLabels.map((item) => (
                    <div key={item.key} className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="text-lg font-semibold text-slate-900">{details?.section_scores?.[item.key] ?? '-'}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                <List title="Strengths" items={latestAnalysis.strengths} color="text-emerald-700" />
                <List title="Weaknesses" items={latestAnalysis.weaknesses} color="text-amber-700" />
                <List title="Top Fixes" items={latestAnalysis.suggestions} color="text-primary" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-xl p-5">
                  <p className="text-sm uppercase tracking-wide text-slate-600">ATS Keywords Missing</p>
                  <List items={details.ats_keywords_missing || []} color="text-slate-700" compact />
                </div>
                <div className="glass rounded-xl p-5">
                  <p className="text-sm uppercase tracking-wide text-slate-600">Stronger Bullet Examples</p>
                  <List items={details.rewritten_bullets || []} color="text-slate-700" compact />
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <p className="text-sm uppercase tracking-wide text-slate-600">Harvard Template Advice</p>
                <List items={details.harvard_template_advice || []} color="text-slate-700" compact />
              </div>
            </div>
          ) : !status.loading ? (
            <div className="glass rounded-xl p-5">
              <p className="text-sm text-slate-600">No resume analysis yet. Upload your first resume PDF.</p>
            </div>
          ) : null}
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass rounded-xl p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-900">Builder Inputs</p>
            <select
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
              value={builder.template}
              onChange={(event) => setBuilder((prev) => ({ ...prev, template: event.target.value }))}
            >
              <option>Harvard</option>
              <option>Executive Minimal</option>
            </select>
            {[
              ['fullName', 'Full name'],
              ['email', 'Email'],
              ['phone', 'Phone'],
              ['linkedin', 'LinkedIn'],
              ['location', 'Location']
            ].map(([key, label]) => (
              <input
                key={key}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
                placeholder={label}
                value={builder[key]}
                onChange={(event) => setBuilder((prev) => ({ ...prev, [key]: event.target.value }))}
              />
            ))}
            {[
              ['summary', 'Professional summary'],
              ['education', 'Education (one line per item)'],
              ['experience', 'Experience (one line per bullet)'],
              ['projects', 'Projects (one line per bullet)'],
              ['skills', 'Skills (comma separated)']
            ].map(([key, placeholder]) => (
              <textarea
                key={key}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
                rows={key === 'summary' ? 3 : 4}
                placeholder={placeholder}
                value={builder[key]}
                onChange={(event) => setBuilder((prev) => ({ ...prev, [key]: event.target.value }))}
              />
            ))}
            <button
              className="px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold"
              type="button"
              onClick={copyBuilderTemplate}
            >
              {status.copied ? 'Copied' : 'Copy resume text'}
            </button>
          </div>

          <div className="glass rounded-xl p-5">
            <p className="text-sm font-semibold text-slate-900 mb-3">{builder.template} Template Preview</p>
            <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-900 space-y-3" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
              <div className="text-center border-b border-slate-300 pb-3">
                <p className="text-xl font-semibold">{builder.fullName || 'Your Name'}</p>
                <p>{[builder.location, builder.phone, builder.email, builder.linkedin].filter(Boolean).join(' | ') || 'City | Phone | Email | LinkedIn'}</p>
              </div>
              <Section title="SUMMARY" content={builder.summary} />
              <Section title="EDUCATION" content={builder.education} />
              <Section title="EXPERIENCE" content={builder.experience} />
              <Section title="PROJECTS" content={builder.projects} />
              <Section title="SKILLS" content={builder.skills} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, content }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wide border-b border-slate-300 pb-1">{title}</p>
      <p className="mt-2 whitespace-pre-wrap">{content || 'Add content here.'}</p>
    </div>
  );
}

function List({ title, items = [], color, compact = false }) {
  return (
    <div>
      {title ? <p className="text-sm uppercase tracking-wide text-slate-600">{title}</p> : null}
      {items.length === 0 ? <p className="text-sm text-slate-500 mt-2">No items yet.</p> : null}
      <ul className={`mt-2 ${compact ? 'space-y-1' : 'space-y-2'} text-sm ${color}`}>
        {items.map((item, index) => (
          <li key={`${title || 'list'}-${index}`}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function formatBuilderText(builder) {
  return [
    builder.fullName || 'Your Name',
    [builder.location, builder.phone, builder.email, builder.linkedin].filter(Boolean).join(' | '),
    '',
    'SUMMARY',
    builder.summary || '',
    '',
    'EDUCATION',
    builder.education || '',
    '',
    'EXPERIENCE',
    builder.experience || '',
    '',
    'PROJECTS',
    builder.projects || '',
    '',
    'SKILLS',
    builder.skills || ''
  ].join('\n');
}
