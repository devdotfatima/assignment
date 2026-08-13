import { ZodError } from 'zod'

import { AppError } from './app-error.js'
import { sendError } from './response.js'

import type { ErrorRequestHandler } from 'express'

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    return sendError(res, 'Validation failed', 400, {
      code: 'VALIDATION_ERROR',
      details: err.flatten(),
    })
  }

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, {
      code: err.code,
      details: err.details,
    })
  }

  console.error({ err }, 'Unhandled error')

  return sendError(res, 'Internal server error', 500, {
    code: 'INTERNAL_ERROR',
  })
}
