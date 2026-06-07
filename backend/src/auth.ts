import type { FastifyReply, FastifyRequest } from 'fastify'

// Populated by @fastify/jwt verification
declare module 'fastify' {
  interface FastifyRequest {
    userId: string
  }
}

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { sub: string }
    user: { sub: string }
  }
}

export async function authGuard(req: FastifyRequest, reply: FastifyReply) {
  try {
    const decoded = await req.jwtVerify<{ sub: string }>()
    req.userId = decoded.sub
  } catch {
    return reply.code(401).send({ error: 'Unauthorized' })
  }
}
