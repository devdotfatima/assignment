export interface BookCandidate {
  id: string
  title: string
  authors: string[]
  firstPublicationYear: number | null
  coverUrl: string | null
  isbn: string | null
}

export interface Book extends BookCandidate {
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
