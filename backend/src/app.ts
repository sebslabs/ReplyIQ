import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import { prismaPlugin } from './plugins/prisma'
import { authPlugin } from './plugins/auth'

import authRoutes from './routes/auth'
import locationRoutes from './routes/locations'
import reviewRoutes from './routes/reviews'
import replyRoutes from './routes/replies'
import settingsRoutes from './routes/settings'
import billingRoutes from './routes/billing'
import googleWebhookRoutes from './routes/webhooks/google'
import { startScheduler } from './services/scheduler'

export async function buildApp() {
  const app = Fastify({
    logger: { level: process.env.NODE_ENV === 'production' ? 'error' : 'info' }
  })

  await app.register(cors, {
    origin: [
      process.env.FRONTEND_URL ?? 'http://localhost:3000',
      'http://localhost:3000',
    ],
    credentials: true,
  })

  await app.register(rateLimit, { max: 100, timeWindow: '1 minute' })
  await app.register(prismaPlugin)
  await app.register(authPlugin)

  app.get('/health', async () => ({ ok: true, ts: Date.now() }))

  await app.register(authRoutes, { prefix: '/auth' })
  await app.register(locationRoutes, { prefix: '/locations' })
  await app.register(reviewRoutes, { prefix: '/reviews' })
  await app.register(replyRoutes, { prefix: '/replies' })
  await app.register(settingsRoutes, { prefix: '/settings' })
  await app.register(billingRoutes, { prefix: '/billing' })
  await app.register(googleWebhookRoutes, { prefix: '/webhooks' })

  startScheduler()

  return app
}
