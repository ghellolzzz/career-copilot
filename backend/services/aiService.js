import fs from 'fs';
import pdfParse from 'pdf-parse';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

async function parsePdf(buffer) {
  const data = await pdfParse(buffer);
  return data.text;
}

export async function analyzeResume(filePath) {
  if (!openai) throw new Error('OpenAI not configured');
  const buffer = fs.readFileSync(filePath);
  const text = await parsePdf(buffer);

  const prompt = [
    'You are a concise career coach for university job seekers.',
    'Given a resume text, return JSON with keys: strengths (array), weaknesses (array), top_fixes (array of 3 short items), score (0-100).',
    'Keep each item under 20 words.',
    'Resume:',
    text.slice(0, 12000)
  ].join('\n');

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(response.choices[0].message.content);
}

export async function generateInterviewQuestions({ role, level }) {
  if (!openai) throw new Error('OpenAI not configured');
  const prompt = [
    `Role: ${role || 'Software Engineer'}`,
    `Level: ${level || 'New Grad / Intern'}`,
    'Generate 8-10 interview questions with one follow-up each.',
    'Return JSON array of objects: { question, followup, category }.',
    'Balance behavioral and role-specific. Keep concise.'
  ].join('\n');

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });

  const parsed = JSON.parse(response.choices[0].message.content);
  return parsed.questions || parsed;
}
