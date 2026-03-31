import { AppError } from '../lib/AppError.js';

export function errorHandler(error, _req, res, _next) {
  const isAppError = error instanceof AppError;
  const status = isAppError ? error.statusCode : 500;

  if (!isAppError) {
    console.error('[UnhandledError]', error);
  }

  return res.status(status).json({
    error: error.message || 'Internal server error',
    details: isAppError ? error.details : undefined,
  });
}
