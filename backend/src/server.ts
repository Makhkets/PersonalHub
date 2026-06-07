import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import { authRoutes } from './routes/authRoutes.js'
import { entityRoutes } from './routes/entityRoutes.js'
import { prisma } from './prisma.js'

const app = Fastify({
  logger: { transport: process.env.NODE_ENV === 'production' ? undefined : { target: 'pino-pretty' } },
})

await app.register(cors, {
  origin: (process.env.CORS_ORIGIN || '*').split(','),
  credentials: true,
})

await app.register(jwt, {
  secret: process.env.JWT_SECRET || 'dev-secret-change-me',
  sign: { expiresIn: '30d' },
})

app.get('/api/health', async () => {
  await prisma.$queryRaw`SELECT 1`
  return { status: 'ok', time: new Date().toISOString() }
})

await app.register(authRoutes)
await app.register(entityRoutes)

const port = Number(process.env.PORT || 4000)
const host = process.env.HOST || '0.0.0.0'

try {
  await app.listen({ port, host })
  app.log.info(`Personal Hub API listening on http://${host}:${port}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
