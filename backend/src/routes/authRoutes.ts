import type { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../prisma.js'
import { authGuard } from '../auth.js'
import { seedUserData } from '../seedUser.js'

const credsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1).optional(),
})

export async function authRoutes(app: FastifyInstance) {
  app.post('/api/auth/register', async (req, reply) => {
    const parsed = credsSchema.safeParse(req.body)
    if (!parsed.success) return reply.code(400).send({ error: 'Invalid input', details: parsed.error.flatten() })
    const { email, password, name } = parsed.data

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return reply.code(409).send({ error: 'Email already registered' })

    const hash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { email, password: hash, name: name || email.split('@')[0] },
    })

    // Seed the new account with sample content so the app feels alive.
    await seedUserData(user.id)

    const token = app.jwt.sign({ sub: user.id })
    return reply.code(201).send({ token, user: { id: user.id, email: user.email, name: user.name, theme: user.theme } })
  })

  app.post('/api/auth/login', async (req, reply) => {
    const parsed = credsSchema.pick({ email: true, password: true }).safeParse(req.body)
    if (!parsed.success) return reply.code(400).send({ error: 'Invalid input' })
    const { email, password } = parsed.data

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return reply.code(401).send({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return reply.code(401).send({ error: 'Invalid credentials' })

    const token = app.jwt.sign({ sub: user.id })
    return { token, user: { id: user.id, email: user.email, name: user.name, theme: user.theme } }
  })

  app.get('/api/auth/me', { preHandler: authGuard }, async (req, reply) => {
    const user = await prisma.user.findUnique({ where: { id: req.userId } })
    if (!user) return reply.code(404).send({ error: 'Not found' })
    return { id: user.id, email: user.email, name: user.name, theme: user.theme }
  })

  app.patch('/api/auth/me', { preHandler: authGuard }, async (req, reply) => {
    const body = req.body as { theme?: string; name?: string }
    const user = await prisma.user.update({
      where: { id: req.userId },
      data: { theme: body.theme, name: body.name },
    })
    return { id: user.id, email: user.email, name: user.name, theme: user.theme }
  })
}
