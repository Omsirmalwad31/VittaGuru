import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = dirname(fileURLToPath(import.meta.url));
const candidatePaths = [
  resolve(__dirname, '..', '..', '..', '.env'),
  resolve(__dirname, '..', '..', '.env'),
  resolve(__dirname, '..', '.env'),
  resolve(process.cwd(), '.env'),
];
const envPath = candidatePaths.find((candidate) => existsSync(candidate));

if (envPath && existsSync(envPath)) {
  const rawEnv = readFileSync(envPath, 'utf8');
  const sanitized = rawEnv
    .split(/\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return false;
      if (trimmed.includes(':') && !trimmed.includes('=')) return false;
      return true;
    })
    .join('\n');

  const parsed = dotenv.parse(sanitized);
  for (const [key, value] of Object.entries(parsed)) {
    if (!process.env[key]) process.env[key] = value;
  }
} else {
  console.warn('Warning: no .env file found for server config. Tried paths:', candidatePaths.join(', '));
}

const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
const hasGroqKey = Boolean(process.env.GROQ_API_KEY?.trim());
const explicitDemoMode = process.env.DEMO_MODE?.trim().toLowerCase();
const demoMode = explicitDemoMode === 'true'
  ? true
  : explicitDemoMode === 'false'
    ? false
    : !(hasGeminiKey || hasGroqKey);

const config = {
  port: Number(process.env.PORT) || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || '',
  groqApiKey: process.env.GROQ_API_KEY?.trim() || '',
  sarvamApiKey: process.env.SARVAM_API_KEY?.trim() || '',
  databaseUrl: process.env.DATABASE_URL || 'mysql://root:root@localhost:3306/vittguru',
  demoMode,
};

export default config;
