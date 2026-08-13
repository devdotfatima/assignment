import type { Request, Response, NextFunction } from 'express'
import type { z } from 'zod'

export const validateQuery = (schema: z.ZodSchema) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.query)

      req.validated ??= {}
      req.validated.query = parsed

      next()
    } catch (error) {
      next(error)
    }
  }
}
