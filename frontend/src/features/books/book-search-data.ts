export interface Book {
  id: string
  title: string
  authors: string[]
  firstPublicationYear: number | null
  coverUrl: string | null
  isbn: string | null
  rating: number | null
}

export interface BookSearchResult {
  books: Book[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}

interface ApiSuccess<T> {
  success: true
  data: T
}

interface ApiError {
  success: false
  error?: {
    message?: string
  }
}

type ApiResponse<T> = ApiSuccess<T> | ApiError

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:4000"
).replace(/\/$/, "")

export async function searchBooks(
  query: string,
  page: number,
  limit: number,
  signal?: AbortSignal,
): Promise<BookSearchResult> {
  const searchParams = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
  })
  const response = await fetch(
    `${API_BASE_URL}/api/v1/books?${searchParams.toString()}`,
    { signal },
  )
  const payload = (await response.json()) as ApiResponse<BookSearchResult>

  if (!response.ok || !payload.success) {
    const message = payload.success
      ? "Unable to search books right now."
      : (payload.error?.message ?? "Unable to search books right now.")
    throw new Error(message)
  }

  return payload.data
}
