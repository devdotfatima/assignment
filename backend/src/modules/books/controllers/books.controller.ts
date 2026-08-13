import { sendSuccess } from '../../../shared/response.js'
import { searchBooks as searchBooksService } from '../services/books.service.js'

import type { BookSearchQuery } from '../validators/books.validators.js'
import type { Request, Response } from 'express'

const searchBooks = async (req: Request, res: Response) => {
  const validatedQuery = req.validated?.query as BookSearchQuery

  const result = await searchBooksService(validatedQuery)
  sendSuccess(res, result)
}

export { searchBooks }
