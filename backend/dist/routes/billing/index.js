"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_raw_body_1 = __importDefault(require("fastify-raw-body"));
const stripe_1 = require("../../services/stripe");
const prisma_1 = require("../../lib/prisma");
const billingRoutes = async (fastify) => {
    await fastify.register(fastify_raw_body_1.default, {
        field: 'rawBody',
        global: false,
        encoding: false,
        runFirst: true,
    });
    // POST /billing/webhook - Stripe webhook
    fastify.post('/webhook', { config: { rawBody: true } }, async (request, reply) => {
        const sig = request.headers['stripe-signature'];
        if (!sig || typeof sig !== 'string') {
            return reply.code(400).send({ error: 'Missing stripe-signature header' });
        }
        let event;
        try {
            event = stripe_1.stripe.webhooks.constructEvent(request.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
        }
        catch (err) {
            request.log.error(err);
            return reply.code(400).send({ error: `Webhook error: ${err.message}` });
        }
        switch (event.type) {
            case 'customer.subscription.updated':
            case 'customer.subscription.created': {
                const subscription = event.data.object;
                const plan = mapStripePriceToPlan(subscription.items?.data?.[0]?.price?.id ?? '');
                const customerId = subscription.customer;
                await prisma_1.prisma.user.updateMany({
                    where: { stripeCustomerId: customerId },
                    data: { plan },
                });
                break;
            }
            case 'customer.subscription.deleted': {
                const subscription = event.data.object;
                const customerId = subscription.customer;
                await prisma_1.prisma.user.updateMany({
                    where: { stripeCustomerId: customerId },
                    data: { plan: 'STARTER' },
                });
                break;
            }
        }
        return { received: true };
    });
    // GET /billing/portal - Stripe customer portal URL
    fastify.get('/portal', async (request, reply) => {
        const user = await fastify.prisma.user.findUnique({
            where: { id: request.user.id },
        });
        const customerId = user?.stripeCustomerId;
        if (!customerId) {
            return reply.code(400).send({ error: 'No billing account found' });
        }
        const session = await stripe_1.stripe.billingPortal.sessions.create({
            customer: customerId,
            return_url: `${process.env.FRONTEND_URL}/dashboard/settings`,
        });
        return { url: session.url };
    });
};
const PRICE_TO_PLAN = {
    [process.env.STRIPE_GROWTH_PRICE_ID ?? '']: 'GROWTH',
    [process.env.STRIPE_AGENCY_PRICE_ID ?? '']: 'AGENCY',
};
function mapStripePriceToPlan(priceId) {
    return PRICE_TO_PLAN[priceId] ?? 'STARTER';
}
exports.default = billingRoutes;
