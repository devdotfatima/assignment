import { env } from '../../../config/env.js'

interface GoogleVolume {
  volumeInfo: {
    averageRating?: number
  }
}

interface GoogleBooksResponse {
  items?: GoogleVolume[]
}

async function getRatingByIsbn(isbn: string): Promise<number | null> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes')

  url.searchParams.set('q', `isbn:${isbn}`)
  url.searchParams.set('maxResults', '1')
  url.searchParams.set('fields', 'items(volumeInfo(averageRating))')

  if (env.googleBooksApiKey) url.searchParams.set('key', env.googleBooksApiKey)

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) return null

    const data = (await response.json()) as GoogleBooksResponse
    const rating = data.items?.[0]?.volumeInfo.averageRating

    return typeof rating === 'number' ? rating : null
  } catch {
    return null
  }
}

export { getRatingByIsbn }
