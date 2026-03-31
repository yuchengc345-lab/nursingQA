import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../lib/AppError.js';
import { createJob, getJob } from '../services/jobStore.js';
import { processGenerateJob } from '../services/workflow.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function validatePrompt(prompt) {
  if (typeof prompt !== 'string') {
    throw new AppError('prompt must be a string', 400);
  }

  const sanitized = prompt.trim();
  if (sanitized.length < 3) {
    throw new AppError('prompt must contain at least 3 characters', 400);
  }

  if (sanitized.length > 500) {
    throw new AppError('prompt must be shorter than 500 characters', 400);
  }

  return sanitized;
}

export function createGenerateRouter(taskQueue) {
  const router = express.Router();

  router.post(
    '/generate',
    asyncHandler(async (req, res) => {
      const prompt = validatePrompt(req.body?.prompt);
      const id = uuidv4();
      const job = createJob(id, prompt);

      taskQueue.enqueue(async () => {
        await processGenerateJob(job);
      });

      return res.status(202).json({
        id,
        status: 'queued',
      });
    }),
  );

  router.get(
    '/status/:id',
    asyncHandler(async (req, res) => {
      const job = getJob(req.params.id);
      if (!job) {
        throw new AppError('job not found', 404, { id: req.params.id });
      }

      return res.status(200).json(job);
    }),
  );

  return router;
}
