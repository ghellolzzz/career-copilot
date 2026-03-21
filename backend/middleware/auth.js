import supabaseAdmin from '../models/supabaseClient.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Missing token' });

    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data?.user) return res.status(401).json({ error: 'Invalid token' });

    req.user = data.user;
    return next();
  } catch (err) {
    return next(err);
  }
}

export function requirePro(req, res, next) {
  // Allow local development without blocking feature work; enforce in production with ENFORCE_PRO=true.
  if (process.env.ENFORCE_PRO !== 'true') {
    return next();
  }
  if (!req.user?.app_metadata?.plan && !req.user?.plan) {
    return res.status(402).json({ error: 'Upgrade to Pro to use this feature' });
  }
  return next();
}
