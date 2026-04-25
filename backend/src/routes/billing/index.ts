import { FastifyPluginAsync } from 'fastify'
import rawBody from 'fastify-raw-body'
import { stripe } from '../../services/stripe'
import { prisma } from '../../lib/prisma'

const billingRoutes: FastifyPluginAsync = async (fastify) => {
  await fastify.register(rawBody, {
    field: 'rawBody',
    global: false,
    encoding: false,
    runFirst: true,
  })

  // POST /billing/webhook - Stripe webhook
  fastify.post('/webhook', { config: { rawBody: true } }, async (request, reply) => {
    const sig = request.headers['stripe-signature']
    if (!sig || typeof sig !== 'string') {
      return reply.code(400).send({ error: 'Missing stripe-signature header' })
    }

    let event
    try {
      event = stripe.webhooks.constructEvent(
        (request as any).rawBody as Buffer,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET!
      )
    } catch (err: any) {
      request.log.error(err)
      return reply.code(400).send({ error: `Webhook error: ${err.message}` })
    }

    switch (event.type) {
      case 'customer.subscription.updated':
      case 'customer.subscription.created': {
        const subscription = event.data.object as any
        const plan = mapStripePriceToPlan(subscription.items?.data?.[0]?.price?.id ?? '')
        const customerId = subscription.customer as string

        await prisma.user.updateMany({
          where: { stripeCustomerId: customerId } as any,
          data: { plan } as any,
        })
        break
      }
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any
        const customerId = subscription.customer as string
        await prisma.user.updateMany({
          where: { stripeCustomerId: customerId } as any,
          data: { plan: 'STARTER' } as any,
        })
        break
      }
    }

    return { received: true }
  })

  // GET /billing/portal - Stripe customer portal URL
  fastify.get('/portal', async (request, reply) => {
    const user = await fastify.prisma.user.findUnique({
      where: { id: request.user.id },
    })
    const customerId = (user as any)?.stripeCustomerId
    if (!customerId) {
      return reply.code(400).send({ error: 'No billing account found' })
    }
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.FRONTEND_URL}/dashboard/settings`,
    })
    return { url: session.url }
  })
}

const PRICE_TO_PLAN: Record<string, 'STARTER' | 'GROWTH' | 'AGENCY'> = {
  [process.env.STRIPE_GROWTH_PRICE_ID ?? '']: 'GROWTH',
  [process.env.STRIPE_AGENCY_PRICE_ID ?? '']: 'AGENCY',
}

function mapStripePriceToPlan(priceId: string): 'STARTER' | 'GROWTH' | 'AGENCY' {
  return PRICE_TO_PLAN[priceId] ?? 'STARTER'
}

export default billingRoutes
