import fs from 'fs';
import pdfParse from 'pdf-parse';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

const aiProvider = (process.env.AI_PROVIDER || (openaiKey ? 'openai' : 'ollama')).toLowerCase();
const openaiModel = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434';
const ollamaModel = process.env.OLLAMA_MODEL || 'llama3.1:8b';

async function parsePdf(buffer) {
  const data = await pdfParse(buffer);
  return data.text;
}

function extractJson(value) {
  if (!value) throw new Error('AI model returned an empty response.');
  const first = value.indexOf('{');
  const last = value.lastIndexOf('}');
  if (first === -1 || last === -1 || last <= first) {
    throw new Error('AI model did not return valid JSON.');
  }
  return JSON.parse(value.slice(first, last + 1));
}

async function callOpenAiJson(prompt) {
  if (!openai) {
    throw new Error('OpenAI not configured. Set OPENAI_API_KEY or switch AI_PROVIDER=ollama.');
  }
  const response = await openai.chat.completions.create({
    model: openaiModel,
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices?.[0]?.message?.content || '{}');
}

async function callOllamaJson(prompt) {
  let response;
  try {
    response = await fetch(`${ollamaBaseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: ollamaModel,
        prompt,
        stream: false,
        format: 'json'
      })
    });
  } catch (err) {
    throw new Error(`Cannot reach Ollama at ${ollamaBaseUrl}. Start Ollama first. (${err.message})`);
  }

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Ollama request failed (${response.status}): ${body || 'No response body'}`);
  }

  const result = await response.json();
  return extractJson(result.response || '');
}

async function runJsonPrompt(prompt) {
  if (aiProvider === 'ollama') return callOllamaJson(prompt);
  return callOpenAiJson(prompt);
}

export async function analyzeResume(filePath) {
  const buffer = fs.readFileSync(filePath);
  const text = await parsePdf(buffer);

  const prompt = [
    'You are a hiring manager and CEO-level evaluator for top internship and new-grad hiring.',
    'Assess resume quality for competitive companies (Google, Meta, Stripe, etc.) with practical feedback.',
    'Return strict JSON with keys:',
    'overall_readiness: number (0-100),',
    'hiring_bar: string (Below Bar | Near Bar | Hireable | Strong Hire),',
    'executive_summary: string (max 40 words),',
    'strengths: string[] (3-5),',
    'weaknesses: string[] (3-5),',
    'top_fixes: string[] (exactly 3, actionable and high impact),',
    'section_scores: object with numeric keys impact, clarity, ats, structure, skills (0-100),',
    'ats_keywords_missing: string[] (0-8),',
    'rewritten_bullets: string[] (0-3 examples of stronger bullets),',
    'harvard_template_advice: string[] (3-5 formatting rules aligned to Harvard style).',
    'Each bullet must be short and specific.',
    'Resume:',
    text.slice(0, 12000)
  ].join('\n');

  const parsed = await runJsonPrompt(prompt);
  return {
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
    weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],
    top_fixes: Array.isArray(parsed.top_fixes) ? parsed.top_fixes : [],
    score: Number.isFinite(parsed.overall_readiness) ? parsed.overall_readiness : null,
    details: {
      overall_readiness: Number.isFinite(parsed.overall_readiness) ? parsed.overall_readiness : null,
      hiring_bar: parsed.hiring_bar || 'Near Bar',
      executive_summary: parsed.executive_summary || '',
      section_scores: parsed.section_scores || {},
      ats_keywords_missing: Array.isArray(parsed.ats_keywords_missing) ? parsed.ats_keywords_missing : [],
      rewritten_bullets: Array.isArray(parsed.rewritten_bullets) ? parsed.rewritten_bullets : [],
      harvard_template_advice: Array.isArray(parsed.harvard_template_advice) ? parsed.harvard_template_advice : []
    }
  };
}

export async function generateInterviewQuestions({ role, level }) {
  const prompt = [
    `Role: ${role || 'Software Engineer'}`,
    `Level: ${level || 'New Grad / Intern'}`,
    'Generate 8-10 interview questions with one follow-up each.',
    'Return strict JSON with key questions: array of objects { question, followup, category }.',
    'Balance behavioral and role-specific questions.'
  ].join('\n');

  const parsed = await runJsonPrompt(prompt);
  return Array.isArray(parsed.questions) ? parsed.questions : [];
}
