import supabase from '../models/supabaseClient.js';

export async function getChecklist(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('user_checklist_status')
      .select('id,item_id,status,notes,checklist_items(name,description)')
      .eq('user_id', req.user.id);
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function updateChecklistItem(req, res, next) {
  try {
    const { itemId } = req.params;
    const payload = { status: req.body.status, notes: req.body.notes };
    const { data, error } = await supabase
      .from('user_checklist_status')
      .upsert({ item_id: itemId, user_id: req.user.id, ...payload })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
}
