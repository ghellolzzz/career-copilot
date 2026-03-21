import { useEffect, useState } from 'react';
import {
  listApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from '../lib/applicationApi.js';

const defaultForm = {
  company: '',
  role: '',
  stage: 'Applied',
  deadline: '',
  notes: ''
};

const stages = ['Applied', 'In Review', 'Interview', 'Offer', 'Rejected'];

const stageClasses = {
  applied: {
    bg: '#e0f2fe',
    text: '#075985',
    border: '#7dd3fc'
  },
  inreview: {
    bg: '#fef3c7',
    text: '#92400e',
    border: '#fcd34d'
  },
  interview: {
    bg: '#ede9fe',
    text: '#5b21b6',
    border: '#c4b5fd'
  },
  offer: {
    bg: '#d1fae5',
    text: '#065f46',
    border: '#6ee7b7'
  },
  rejected: {
    bg: '#ffe4e6',
    text: '#9f1239',
    border: '#fda4af'
  }
};

function stageKey(stage = '') {
  return String(stage).toLowerCase().replace(/\s+/g, '');
}

function getStageClasses(stage) {
  return stageClasses[stageKey(stage)] || stageClasses.applied;
}

function getStageStyle(stage) {
  const color = getStageClasses(stage);
  return {
    backgroundColor: color.bg,
    color: color.text,
    borderColor: color.border
  };
}

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ loading: true, saving: false, error: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [sortBy, setSortBy] = useState('deadline_asc');

  async function loadApplications() {
    setStatus((prev) => ({ ...prev, loading: true, error: '' }));
    try {
      const data = await listApplications();
      setApplications(data);
      setStatus((prev) => ({ ...prev, loading: false }));
    } catch (err) {
      setStatus((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  }

  const isSetupIssue = status.error.toLowerCase().includes('database setup incomplete');

  useEffect(() => {
    loadApplications();
  }, []);

  function applyRow(row) {
    setEditingId(row.id);
    setForm({
      company: row.company || '',
      role: row.role || '',
      stage: row.stage || 'Applied',
      deadline: row.deadline || '',
      notes: row.notes || ''
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(defaultForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus((prev) => ({ ...prev, saving: true, error: '' }));
    try {
      if (editingId) {
        const updated = await updateApplication(editingId, form);
        setApplications((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      } else {
        const created = await createApplication(form);
        setApplications((prev) => [...prev, created]);
      }
      resetForm();
      setStatus((prev) => ({ ...prev, saving: false }));
    } catch (err) {
      setStatus((prev) => ({ ...prev, saving: false, error: err.message }));
    }
  }

  async function handleDelete(id) {
    setStatus((prev) => ({ ...prev, error: '' }));
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setStatus((prev) => ({ ...prev, error: err.message }));
    }
  }

  const filteredApplications = applications
    .filter((row) => {
      const text = `${row.company || ''} ${row.role || ''}`.toLowerCase();
      const matchesSearch = text.includes(searchTerm.toLowerCase());
      const matchesStage = stageFilter === 'All' || stageKey(row.stage) === stageKey(stageFilter);
      return matchesSearch && matchesStage;
    })
    .sort((a, b) => {
      if (sortBy === 'company_asc') return (a.company || '').localeCompare(b.company || '');
      if (sortBy === 'company_desc') return (b.company || '').localeCompare(a.company || '');

      const aDate = a.deadline ? new Date(a.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      const bDate = b.deadline ? new Date(b.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      if (sortBy === 'deadline_desc') return bDate - aDate;
      return aDate - bDate;
    });

  return (
    <div className="space-y-4">
      <form className="glass rounded-xl p-5 space-y-4" onSubmit={handleSubmit}>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold">{editingId ? 'Edit application' : 'Add application'}</p>
          {editingId ? (
            <button
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-100"
              type="button"
              onClick={resetForm}
            >
              Cancel edit
            </button>
          ) : null}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            placeholder="Company"
            value={form.company}
            onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
            required
          />
          <input
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            placeholder="Role"
            value={form.role}
            onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
            required
          />
          <input
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            type="date"
            value={form.deadline}
            onChange={(event) => setForm((prev) => ({ ...prev, deadline: event.target.value }))}
          />
          <input
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            placeholder="Notes"
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
          />
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Stage</p>
            <div className="flex flex-wrap gap-2">
              {stages.map((stage) => {
                const selected = stage === form.stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, stage }))}
                    style={selected ? getStageStyle(stage) : undefined}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      selected
                        ? 'ring-2 ring-offset-1 ring-slate-300'
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        {status.error ? (
          <p className={`text-sm ${isSetupIssue ? 'text-amber-700' : 'text-red-600'}`}>{status.error}</p>
        ) : null}
        <button
          className="px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60"
          type="submit"
          disabled={status.saving}
        >
          {status.saving ? 'Saving...' : editingId ? 'Update application' : 'Create application'}
        </button>
      </form>

      <div className="glass rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-lg font-semibold">Your applications</p>
          <p className="text-sm text-slate-500">{applications.length} total</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <input
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            placeholder="Search company or role"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <select
            style={stageFilter === 'All' ? undefined : getStageStyle(stageFilter)}
            className="border rounded-lg px-3 py-2.5 text-sm bg-white border-slate-300 text-slate-700"
            value={stageFilter}
            onChange={(event) => setStageFilter(event.target.value)}
          >
            <option value="All">All stages</option>
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
          <select
            className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="deadline_asc">Sort: Deadline (soonest)</option>
            <option value="deadline_desc">Sort: Deadline (latest)</option>
            <option value="company_asc">Sort: Company A-Z</option>
            <option value="company_desc">Sort: Company Z-A</option>
          </select>
        </div>
        {status.loading ? <p className="text-sm text-slate-600">Loading applications...</p> : null}
        {isSetupIssue ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Run <code>backend/sql/001_applications.sql</code> in Supabase SQL Editor, then refresh this page.
          </div>
        ) : null}
        {!status.loading && !isSetupIssue && applications.length === 0 ? (
          <p className="text-sm text-slate-600">No applications yet. Add your first one above.</p>
        ) : null}
        {!status.loading && !isSetupIssue && applications.length > 0 ? (
          <div className="space-y-3">
            {filteredApplications.length === 0 ? (
              <p className="text-sm text-slate-600">No applications match your current filters.</p>
            ) : null}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {filteredApplications.map((row) => (
                <article key={row.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-slate-900">{row.company}</p>
                      <p className="text-sm text-slate-600 mt-0.5">{row.role}</p>
                    </div>
                    <span
                      style={getStageStyle(row.stage)}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5 opacity-80" />
                      {row.stage}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <p className="text-slate-500">Deadline</p>
                    <p className="text-slate-700 font-medium">{row.deadline || 'Not set'}</p>
                  </div>
                  {row.notes ? <p className="mt-3 text-sm text-slate-600 line-clamp-2">{row.notes}</p> : null}
                  <div className="mt-4 inline-flex items-center rounded-lg border border-slate-200 overflow-hidden bg-white shadow-sm">
                    <button
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                      type="button"
                      onClick={() => applyRow(row)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1.5 text-xs font-medium text-red-600 border-l border-slate-200 hover:bg-red-50 transition-colors"
                      type="button"
                      onClick={() => handleDelete(row.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
