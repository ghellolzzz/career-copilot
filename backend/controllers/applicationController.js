import supabase from '../models/supabaseClient.js';

function handleDbError(error, res, fallbackMessage) {
  if (error?.code === '42P01') {
    return res.status(500).json({
      error: 'Database setup incomplete: run backend/sql/001_applications.sql in Supabase SQL Editor.'
    });
  }
  return res.status(400).json({ error: error?.message || fallbackMessage });
}

function normalizePayload(body = {}) {
  return {
    company: body.company?.trim(),
    role: body.role?.trim(),
    stage: body.stage?.trim() || 'Applied',
    deadline: body.deadline || null,
    notes: body.notes?.trim() || null
  };
}

export async function listApplications(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', req.user.id)
      .order('deadline', { ascending: true });
    if (error) return handleDbError(error, res, 'Unable to load applications.');
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function createApplication(req, res, next) {
  try {
    const normalized = normalizePayload(req.body);
    if (!normalized.company || !normalized.role) {
      return res.status(400).json({ error: 'Company and role are required.' });
    }

    const payload = { ...normalized, user_id: req.user.id };
    const { data, error } = await supabase.from('applications').insert(payload).select().single();
    if (error) return handleDbError(error, res, 'Unable to create application.');

    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const { id } = req.params;
    const normalized = normalizePayload(req.body);
    if (!normalized.company || !normalized.role) {
      return res.status(400).json({ error: 'Company and role are required.' });
    }

    const { data, error } = await supabase
      .from('applications')
      .update(normalized)
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();
    if (error) {
      if (error.code === 'PGRST116') return res.status(404).json({ error: 'Application not found.' });
      return handleDbError(error, res, 'Unable to update application.');
    }
    if (!data) return res.status(404).json({ error: 'Application not found.' });

    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('applications')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select('id')
      .single();
    if (error) {
      if (error.code === 'PGRST116') return res.status(404).json({ error: 'Application not found.' });
      return handleDbError(error, res, 'Unable to delete application.');
    }
    if (!data) return res.status(404).json({ error: 'Application not found.' });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
