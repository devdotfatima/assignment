import { AppError } from '../../../shared/app-error.js'

import type { BookCandidate } from '../books.types.js'
import type { BookSearchQuery } from '../validators/books.validators.js'

interface OpenLibraryBook {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
  isbn?: string[]
}

interface OpenLibraryResponse {
  numFound?: number
  num_found?: number
  start?: number
  docs: OpenLibraryBook[]
}

export interface OpenLibrarySearchResult {
  total: number
  start: number
  books: BookCandidate[]
}

function formatBook(book: OpenLibraryBook): BookCandidate | null {
  const id = book.key?.replace(/^\/works\//, '').trim()
  const title = book.title?.trim()
  const isbn =
    book.isbn?.find((value) => value.length === 13) ??
    book.isbn?.find((value) => value.length === 10) ??
    null

  if (!id || !title) return null

  return {
    id,
    title,
    authors: book.author_name ?? [],
    firstPublicationYear: book.first_publish_year ?? null,
    coverUrl: book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg?default=false`
      : null,
    isbn,
  }
}

function unavailableError(): AppError {
  return new AppError('Book catalog is temporarily unavailable', 503, {
    code: 'OPEN_LIBRARY_UNAVAILABLE',
  })
}

async function searchBooks({ q, page, limit }: BookSearchQuery): Promise<OpenLibrarySearchResult> {
  const url = new URL('https://openlibrary.org/search.json')

  url.searchParams.set('q', q)
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('fields', 'key,title,author_name,first_publish_year,cover_i,isbn')

  let response: Response

  try {
    response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'MyBookDiscoveryApp/1.0 (fatimaaliforwork@gmail.com)',
      },
      signal: AbortSignal.timeout(10000),
    })
  } catch (error) {
    console.error('Error fetching from Open Library:', error)
    throw unavailableError()
  }

  if (!response.ok) throw unavailableError()

  let data: OpenLibraryResponse

  try {
    data = (await response.json()) as OpenLibraryResponse
  } catch {
    throw unavailableError()
  }
  if (!Array.isArray(data.docs)) throw unavailableError()

  const books = data.docs.map(formatBook).filter((book): book is BookCandidate => book !== null)
  const total = data.numFound ?? data.num_found ?? books.length
  const start = data.start ?? (page - 1) * limit

  return { total, start, books }
}

export { searchBooks }
