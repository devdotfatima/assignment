import 'dotenv/config'

const required = (key: string) => {
  const v = process.env[key]
  if (!v) throw new Error(`Missing env: ${key}`)
  return v
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  clientUrl: required('CLIENT_URL'),
  googleBooksApiKey: process.env.GOOGLE_BOOKS_API_KEY?.trim() || undefined,
}
