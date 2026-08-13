import { Router } from 'express'

import { validateQuery } from '../../../shared/middleware/validateRequest.js'
import { searchBooks } from '../controllers/books.controller.js'
import { bookSearchQuerySchema } from '../validators/books.validators.js'

const router = Router()

router.get('/', validateQuery(bookSearchQuerySchema), searchBooks)

export default router
