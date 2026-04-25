"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const googleWebhookRoutes = async (fastify) => {
    // POST /webhooks/google - Google My Business push notification
    fastify.post('/google', async (request, reply) => {
        // Google sends base64 encoded data
        // We'd parse it and trigger a review fetch for the specific location
        request.log.info('Received Google GMB Webhook');
        return reply.code(200).send();
    });
};
exports.default = googleWebhookRoutes;
