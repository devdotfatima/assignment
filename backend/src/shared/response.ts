import type { Response } from 'express'

export type ApiSuccess<T = null> = {
  success: true
  data: T
}

export type ApiError = {
  success: false
  error: {
    message: string
    code?: string
    details?: unknown
  }
}

export function sendSuccess<T>(res: Response, data: T, statusCode = 200): void {
  res.status(statusCode).json({
    success: true,
    data,
  })
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  options?: {
    code?: string
    details?: unknown
  },
): void {
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      code: options?.code,
      details: options?.details,
    },
  })
}
