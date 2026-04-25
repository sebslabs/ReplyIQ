import { FastifyPluginAsync } from 'fastify'
import {
  createLocationSchema,
  updateLocationSchema,
  connectGoogleSchema,
  connectYelpSchema,
  connectTripadvisorSchema,
} from './schema'

const locationRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /locations - list user's locations
  fastify.get('/', async (request) => {
    return fastify.prisma.location.findMany({
      where: { userId: request.user.id },
      include: { _count: { select: { reviews: true } } },
      orderBy: { createdAt: 'desc' },
    })
  })

  // POST /locations - create new location
  fastify.post('/', async (request, reply) => {
    const data = createLocationSchema.parse(request.body)
    const location = await fastify.prisma.location.create({
      data: { ...data, userId: request.user.id },
    })
    return reply.code(201).send(location)
  })

  // PATCH /locations/:id - update location
  fastify.patch('/:id', async (request) => {
    const { id } = request.params as { id: string }
    const data = updateLocationSchema.parse(request.body)
    return fastify.prisma.location.update({
      where: { id, userId: request.user.id },
      data,
    })
  })

  // DELETE /locations/:id - soft delete (isActive: false)
  fastify.delete('/:id', async (request) => {
    const { id } = request.params as { id: string }
    await fastify.prisma.location.update({
      where: { id, userId: request.user.id },
      data: { isActive: false },
    })
    return { success: true }
  })

  // POST /locations/:id/google - connect Google My Business
  fastify.post('/:id/google', async (request) => {
    const { id } = request.params as { id: string }
    const { googlePlaceId, googleToken } = connectGoogleSchema.parse(request.body)
    return fastify.prisma.location.update({
      where: { id, userId: request.user.id },
      data: { googlePlaceId, googleToken },
    })
  })

  // POST /locations/:id/yelp - connect Yelp
  fastify.post('/:id/yelp', async (request) => {
    const { id } = request.params as { id: string }
    const { yelpBusinessId } = connectYelpSchema.parse(request.body)
    return fastify.prisma.location.update({
      where: { id, userId: request.user.id },
      data: { yelpBusinessId },
    })
  })

  // POST /locations/:id/tripadvisor - connect Tripadvisor
  fastify.post('/:id/tripadvisor', async (request) => {
    const { id } = request.params as { id: string }
    const { tripadvisorId } = connectTripadvisorSchema.parse(request.body)
    return fastify.prisma.location.update({
      where: { id, userId: request.user.id },
      data: { tripadvisorId },
    })
  })
}

export default locationRoutes
