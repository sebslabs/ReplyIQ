import { FastifyPluginAsync } from 'fastify'

const googleWebhookRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /webhooks/google - Google My Business push notification
  fastify.post('/google', async (request, reply) => {
    // Google sends base64 encoded data
    // We'd parse it and trigger a review fetch for the specific location
    request.log.info('Received Google GMB Webhook')
    return reply.code(200).send()
  })
}

export default googleWebhookRoutes
