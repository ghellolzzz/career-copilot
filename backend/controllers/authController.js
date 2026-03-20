import supabase from '../models/supabaseClient.js';

export async function signup(req, res, next) {
  try {
    const { email, password, confirmPassword } = req.body;
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'Please fill in email, password, and confirm password.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Password does not match.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      return res.status(400).json({ error: error.message || 'Unable to create account right now.' });
    }

    res.status(201).json({ user: data.user });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const message = (error.message || '').toLowerCase();
      if (message.includes('invalid login credentials')) {
        return res.status(401).json({ error: 'Incorrect email or password.' });
      }
      return res.status(401).json({ error: error.message || 'Unable to log in right now.' });
    }

    res.json({ session: data.session, user: data.user });
  } catch (err) {
    next(err);
  }
}
