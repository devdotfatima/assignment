import app from './app.js'
import { env } from './config/env.js'

const PORT = env.port


function startServer() {
  try {
    app.listen(PORT, () => {
      console.info(`Health check: http://localhost:${PORT}/health`)
    })
  } catch (error) {
    console.error({ error }, 'Failed to start server')
    process.exit(1)
  }
}



void startServer()
