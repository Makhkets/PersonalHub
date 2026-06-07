import type { FastifyInstance } from 'fastify'
import { prisma } from '../prisma.js'
import { authGuard } from '../auth.js'

type Delegate = {
  findMany: (args: any) => Promise<any[]>
  create: (args: any) => Promise<any>
  update: (args: any) => Promise<any>
  delete: (args: any) => Promise<any>
}

interface CrudOptions {
  path: string
  model: keyof typeof prisma
  orderBy?: any
  // Whitelist of fields the client may write (create + update).
  writable: string[]
  // Optional defaults applied on create.
  defaults?: Record<string, any>
}

function pick(obj: any, keys: string[]) {
  const out: Record<string, any> = {}
  if (!obj) return out
  for (const k of keys) if (k in obj) out[k] = obj[k]
  return out
}

// Registers GET (list), POST (create), PATCH/:id (update), DELETE/:id for a model.
export function registerCrud(app: FastifyInstance, opts: CrudOptions) {
  const delegate = () => prisma[opts.model] as unknown as Delegate

  app.get(opts.path, { preHandler: authGuard }, async (req) => {
    return delegate().findMany({ where: { userId: req.userId }, orderBy: opts.orderBy })
  })

  app.post(opts.path, { preHandler: authGuard }, async (req, reply) => {
    const data = { ...opts.defaults, ...pick(req.body, opts.writable), userId: req.userId }
    const created = await delegate().create({ data })
    return reply.code(201).send(created)
  })

  app.patch(`${opts.path}/:id`, { preHandler: authGuard }, async (req, reply) => {
    const { id } = req.params as { id: string }
    const existing = await delegate().findMany({ where: { id, userId: req.userId } })
    if (!existing.length) return reply.code(404).send({ error: 'Not found' })
    const data = pick(req.body, opts.writable)
    const updated = await delegate().update({ where: { id }, data })
    return updated
  })

  app.delete(`${opts.path}/:id`, { preHandler: authGuard }, async (req, reply) => {
    const { id } = req.params as { id: string }
    const existing = await delegate().findMany({ where: { id, userId: req.userId } })
    if (!existing.length) return reply.code(404).send({ error: 'Not found' })
    await delegate().delete({ where: { id } })
    return reply.code(204).send()
  })
}
