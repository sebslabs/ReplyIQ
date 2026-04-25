"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const schema_1 = require("./schema");
const axios_1 = __importDefault(require("axios"));
const settingsRoutes = async (fastify) => {
    // GET /settings - get user settings
    fastify.get('/', async (request) => {
        return fastify.prisma.settings.findUnique({
            where: { userId: request.user.id }
        });
    });
    // PATCH /settings - update settings
    fastify.patch('/', async (request) => {
        const data = schema_1.updateSettingsSchema.parse(request.body);
        return fastify.prisma.settings.upsert({
            where: { userId: request.user.id },
            update: data,
            create: { ...data, userId: request.user.id }
        });
    });
    // POST /settings/slack/test - send test message
    fastify.post('/slack/test', async (request, reply) => {
        const { slackWebhook } = request.body;
        if (!slackWebhook)
            return reply.code(400).send({ error: 'Missing webhook URL' });
        try {
            await axios_1.default.post(slackWebhook, {
                text: '🚀 *ReplyIQ Slack Integration Test successful!* You will receive alerts for new reviews here.'
            });
            return { success: true };
        }
        catch (err) {
            return reply.code(400).send({ error: 'Failed to send test message' });
        }
    });
};
exports.default = settingsRoutes;
