import path from 'path';
import { fileURLToPath } from 'url';
import supabase from '../models/supabaseClient.js';
import { analyzeResume, generateInterviewQuestions } from '../services/aiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function resumeAnalysis(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const filePath = path.join(__dirname, '..', req.file.path);
    const analysis = await analyzeResume(filePath);

    const { data, error } = await supabase
      .from('resume_analyses')
      .insert({
        user_id: req.user.id,
        strengths: analysis.strengths || [],
        weaknesses: analysis.weaknesses || [],
        suggestions: analysis.top_fixes || [],
        score: analysis.score || null,
        model_metadata: { model: 'gpt-4o-mini' }
      })
      .select()
      .single();
    if (error) throw error;

    res.json({ analysis: data });
  } catch (err) {
    next(err);
  }
}

export async function listResumeAnalyses(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('resume_analyses')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function interviewQuestions(req, res, next) {
  try {
    const { role, level } = req.body;
    const questions = await generateInterviewQuestions({ role, level });
    const { data, error } = await supabase
      .from('interview_sessions')
      .insert({ user_id: req.user.id, role, level })
      .select()
      .single();
    if (error) throw error;

    const insertQuestions = questions.map((q) => ({
      session_id: data.id,
      question: q.question || q,
      followup: q.followup || '',
      category: q.category || 'general'
    }));
    await supabase.from('interview_questions').insert(insertQuestions);

    res.json({ session: data, questions: insertQuestions });
  } catch (err) {
    next(err);
  }
}
