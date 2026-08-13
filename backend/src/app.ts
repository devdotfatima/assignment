import compression from 'compression'
import cors from 'cors'
import express from 'express'

import { env } from './config/env.js'
import { bookRoutes } from './modules/books/index.js'
import { errorHandler } from './shared/error-handler.js'

const app = express()

const corsOptions = {
  origin: env.clientUrl, 
  methods: 'GET,POST,PUT,DELETE,OPTIONS',
}

app.use(cors(corsOptions))


app.use(compression())


app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})


app.use('/api/v1/books', bookRoutes)


app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { message: 'Route not found', code: 'NOT_FOUND' },
  })
})


app.use(errorHandler)

export default app
