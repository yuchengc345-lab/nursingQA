import dotenv from 'dotenv';

dotenv.config();

function toInt(value, fallback) {
  const parsed = Number.parseInt(value || '', 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: toInt(process.env.PORT, 3001),
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  queueConcurrency: Math.max(1, toInt(process.env.QUEUE_CONCURRENCY, 2)),
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
  nanoBananaApiKey: process.env.NANO_BANANA_API_KEY || '',
  seedanceApiKey: process.env.SEEDANCE_API_KEY || '',
};
