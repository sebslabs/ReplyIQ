import { FastifyPluginAsync } from 'fastify'
import { getReviewsSchema, updateReviewStatusSchema } from './schema'
import { generateReply } from '../../services/ai'

const reviewRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /reviews - list reviews with filters
  fastify.get('/', async (request) => {
    const { platform, rating, status, locationId } = getReviewsSchema.parse(request.query)

    return fastify.prisma.review.findMany({
      where: {
        location: { userId: request.user.id },
        ...(platform && { platform }),
        ...(rating && { rating: Number(rating) }),
        ...(status && { status }),
        ...(locationId && { locationId }),
      },
      include: { location: true },
      orderBy: { reviewedAt: 'desc' },
    })
  })

  // GET /reviews/:id - single review
  fastify.get('/:id', async (request) => {
    const { id } = request.params as { id: string }
    return fastify.prisma.review.findFirstOrThrow({
      where: { id, location: { userId: request.user.id } },
      include: { location: true },
    })
  })

  // PATCH /reviews/:id - update status (APPROVED | IGNORED)
  fastify.patch('/:id', async (request) => {
    const { id } = request.params as { id: string }
    const { status } = updateReviewStatusSchema.parse(request.body)

    return fastify.prisma.review.update({
      where: { id, location: { userId: request.user.id } },
      data: { status },
    })
  })

  // POST /reviews/:id/regenerate - regenerate AI draft
  fastify.post('/:id/regenerate', async (request) => {
    const { id } = request.params as { id: string }
    const review = await fastify.prisma.review.findFirstOrThrow({
      where: { id, location: { userId: request.user.id } },
      include: { location: { include: { user: { include: { settings: true } } } } },
    })

    const settings = review.location.user.settings
    const aiDraft = await generateReply({
      reviewBody: review.body,
      reviewerName: review.reviewerName,
      rating: review.rating,
      businessName: review.location.name,
      tone: settings?.tone ?? 'PROFESSIONAL',
      customInstructions: settings?.customInstructions ?? null,
      language: settings?.language ?? 'en',
    })

    return fastify.prisma.review.update({
      where: { id },
      data: { aiDraft, status: 'DRAFT_READY' },
    })
  })
}

export default reviewRoutes
