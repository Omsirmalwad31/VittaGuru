import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config/index.js';
import { isGeminiAvailable, isGroqAvailable, isLlmAvailable } from './services/gemini.js';
import { initializeDatabase, closeDatabase } from './services/database.js';
import agentsRouter from './routes/agents.js';
import educationRouter from './routes/education.js';
import threatRouter from './routes/threat.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.resolve(__dirname, '../../client/dist');

export const app = express();

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
  });
  next();
});

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const allowedOrigins = new Set([
      config.clientUrl,
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:8080',
      'http://127.0.0.1:8080',
    ]);
    return callback(null, allowedOrigins.has(origin) ? true : new Error('Origin is not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'vittguru-server',
    demoMode: config.demoMode,
    database: config.databaseUrl ? 'connected' : 'not configured',
    gemini: isGeminiAvailable(),
    groq: isGroqAvailable(),
    llm: isLlmAvailable(),
  });
});

app.use('/api/agents', agentsRouter);
app.use('/api/education', educationRouter);
app.use('/api/threat', threatRouter);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use(notFoundHandler);
app.use(errorHandler);

export async function startServer(port = config.port) {
  try {
    // Initialize database
    await initializeDatabase();
  } catch (error) {
    console.warn('⚠ Database initialization warning:', error.message);
  }

  const host = '0.0.0.0';

  const server = app.listen(port, host, () => {
    console.log(`VittGuru server running on http://localhost:${port}`);
    console.log(`Demo mode: ${config.demoMode ? 'ON (mock agents)' : 'OFF (live LLM enabled)'}`);
    if (!config.demoMode) {
      console.log(`LLM providers: Gemini=${isGeminiAvailable() ? 'ready' : 'off'}, Groq=${isGroqAvailable() ? 'ready' : 'off'}`);
    }
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the other Node process, then restart.`);
      process.exit(1);
    }

    console.error('Failed to start server:', error);
    process.exit(1);
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    console.log('\nShutting down gracefully...');
    await closeDatabase();
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  });
}

startServer();
