import { z } from 'zod'

export const bookSearchQuerySchema = z.object({
  q: z.string().trim().min(1).max(100),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(40).default(12),
})

export type BookSearchQuery = z.infer<typeof bookSearchQuerySchema>
