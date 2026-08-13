export class AppError extends Error {
  public readonly statusCode: number
  public readonly code?: string
  public readonly details?: unknown

  constructor(
    message: string,
    statusCode = 500,
    options?: {
      code?: string
      details?: unknown
    },
  ) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
    this.code = options?.code
    this.details = options?.details

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError)
    }
  }
}
