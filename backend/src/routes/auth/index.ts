import { FastifyPluginAsync } from 'fastify'

const authRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /auth/verify - Verify token and return user
  // (Auth logic already handled in preHandler plugin, this endpoint just returns the user)
  fastify.post('/verify', async (request) => {
    return { user: request.user }
  })
}

export default authRoutes
