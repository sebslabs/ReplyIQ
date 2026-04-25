import { FastifyPluginAsync } from 'fastify'
import { updateSettingsSchema } from './schema'
import axios from 'axios'

const settingsRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /settings - get user settings
  fastify.get('/', async (request) => {
    return fastify.prisma.settings.findUnique({
      where: { userId: request.user.id }
    })
  })

  // PATCH /settings - update settings
  fastify.patch('/', async (request) => {
    const data = updateSettingsSchema.parse(request.body)
    
    return fastify.prisma.settings.upsert({
      where: { userId: request.user.id },
      update: data,
      create: { ...data, userId: request.user.id } as any
    })
  })

  // POST /settings/slack/test - send test message
  fastify.post('/slack/test', async (request, reply) => {
    const { slackWebhook } = request.body as { slackWebhook: string }
    if (!slackWebhook) return reply.code(400).send({ error: 'Missing webhook URL' })

    try {
      await axios.post(slackWebhook, {
        text: '🚀 *ReplyIQ Slack Integration Test successful!* You will receive alerts for new reviews here.'
      })
      return { success: true }
    } catch (err) {
      return reply.code(400).send({ error: 'Failed to send test message' })
    }
  })
}

export default settingsRoutes
