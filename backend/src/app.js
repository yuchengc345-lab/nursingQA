import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { createGenerateRouter } from './routes/generate.js';
import { TaskQueue } from './services/taskQueue.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

export function createApp() {
  const app = express();
  const queue = new TaskQueue(env.queueConcurrency);

  app.use(
    cors({
      origin: env.frontendOrigin,
    }),
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.status(200).json({
      ok: true,
      queueConcurrency: env.queueConcurrency,
    });
  });

  app.use('/', createGenerateRouter(queue));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
