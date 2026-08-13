import { getRatingByIsbn } from '../clients/google-books.client.js'
import { searchBooks as searchOpenLibrary } from '../clients/open-library.client.js'

import type { Book, BookSearchResult } from '../books.types.js'
import type { BookSearchQuery } from '../validators/books.validators.js'

async function searchBooks(query: BookSearchQuery): Promise<BookSearchResult> {
  const openLibraryResult = await searchOpenLibrary(query)
  const books: Book[] = await Promise.all(
    openLibraryResult.books.map(async (book) => ({
      ...book,
      rating: book.isbn ? await getRatingByIsbn(book.isbn) : null,
    })),
  )

  return {
    books,
    pagination: {
      page: query.page,
      limit: query.limit,
      total: openLibraryResult.total,
    },
  }
}

export { searchBooks }
