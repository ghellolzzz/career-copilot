import supabase from '../models/supabaseClient.js';

export async function listApplications(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', req.user.id)
      .order('deadline', { ascending: true });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function createApplication(req, res, next) {
  try {
    const payload = { ...req.body, user_id: req.user.id };
    const { data, error } = await supabase.from('applications').insert(payload).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('applications')
      .update(req.body)
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const { id } = req.params;
    const { error } = await supabase.from('applications').delete().eq('id', id).eq('user_id', req.user.id);
    if (error) throw error;
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
