"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const schema_1 = require("./schema");
const google_1 = require("../../services/google");
const replyRoutes = async (fastify) => {
    // POST /replies/:reviewId/publish - publish reply to platform
    fastify.post('/:reviewId/publish', async (request, reply) => {
        const { reviewId } = request.params;
        const review = await fastify.prisma.review.findFirstOrThrow({
            where: { id: reviewId, location: { userId: request.user.id } },
            include: { location: true },
        });
        const parsed = schema_1.publishReplySchema.safeParse(request.body);
        const replyText = parsed.success ? parsed.data.replyText : review.aiDraft;
        if (!replyText) {
            return reply.code(400).send({ error: 'No reply text available' });
        }
        try {
            if (review.platform === 'GOOGLE' &&
                review.location.googlePlaceId &&
                review.location.googleToken) {
                await (0, google_1.publishGoogleReply)(review.location.googlePlaceId, review.externalId.replace('google_', ''), review.location.googleToken, replyText);
            }
            return fastify.prisma.review.update({
                where: { id: reviewId },
                data: {
                    status: 'PUBLISHED',
                    publishedAt: new Date(),
                    aiDraft: replyText,
                },
            });
        }
        catch (err) {
            request.log.error(err);
            return reply.code(500).send({ error: 'Failed to publish reply' });
        }
    });
    // POST /replies/:reviewId/draft - save edited draft
    fastify.post('/:reviewId/draft', async (request) => {
        const { reviewId } = request.params;
        const { draft } = schema_1.saveDraftSchema.parse(request.body);
        return fastify.prisma.review.update({
            where: { id: reviewId, location: { userId: request.user.id } },
            data: { aiDraft: draft, status: 'APPROVED' },
        });
    });
};
exports.default = replyRoutes;
