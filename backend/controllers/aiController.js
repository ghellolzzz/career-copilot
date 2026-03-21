import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import supabase from '../models/supabaseClient.js';
import { analyzeResume, generateInterviewQuestions } from '../services/aiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function handleAiDbError(error, res, fallbackMessage) {
  if (error?.code === '42P01') {
    return res.status(500).json({
      error: 'Database setup incomplete: run backend/sql/002_resume_analyses.sql in Supabase SQL Editor.'
    });
  }
  return res.status(400).json({ error: error?.message || fallbackMessage });
}

export async function resumeAnalysis(req, res, next) {
  let filePath = '';
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    if (!req.file.mimetype?.includes('pdf')) {
      return res.status(400).json({ error: 'Please upload a PDF resume.' });
    }

    filePath = path.join(__dirname, '..', req.file.path);
    const analysis = await analyzeResume(filePath);

    const { data, error } = await supabase
      .from('resume_analyses')
      .insert({
        user_id: req.user.id,
        strengths: analysis.strengths || [],
        weaknesses: analysis.weaknesses || [],
        suggestions: analysis.top_fixes || [],
        score: analysis.score || null,
        model_metadata: {
          model: process.env.AI_PROVIDER === 'ollama' ? process.env.OLLAMA_MODEL || 'ollama' : 'gpt-4o-mini',
          provider: process.env.AI_PROVIDER || 'openai',
          details: analysis.details || {}
        }
      })
      .select()
      .single();
    if (error) return handleAiDbError(error, res, 'Unable to save resume analysis.');

    res.json({ analysis: data, details: analysis.details || {} });
  } catch (err) {
    next(err);
  } finally {
    if (filePath) {
      await fs.unlink(filePath).catch(() => {});
    }
  }
}

export async function listResumeAnalyses(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('resume_analyses')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });
    if (error) return handleAiDbError(error, res, 'Unable to load resume analyses.');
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
