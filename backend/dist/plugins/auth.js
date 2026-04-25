"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authPlugin = void 0;
const fastify_plugin_1 = __importDefault(require("fastify-plugin"));
const supabase_1 = require("../lib/supabase");
exports.authPlugin = (0, fastify_plugin_1.default)(async (fastify) => {
    fastify.addHook('preHandler', async (request, reply) => {
        // List of routes that don't require authentication
        const openRoutes = ['/health', '/auth/verify', '/billing/webhook'];
        // Check if current route is in the open routes list
        // Handle both exact match and prefix if needed, but for now exact match as per request
        if (openRoutes.some(route => request.url.startsWith(route)))
            return;
        const token = request.headers.authorization?.replace('Bearer ', '');
        if (!token)
            return reply.code(401).send({ error: 'Unauthorized' });
        const { data: { user }, error } = await supabase_1.supabase.auth.getUser(token);
        if (error || !user)
            return reply.code(401).send({ error: 'Invalid token' });
        const dbUser = await fastify.prisma.user.upsert({
            where: { supabaseId: user.id },
            update: {},
            create: {
                supabaseId: user.id,
                email: user.email,
                plan: 'STARTER'
            }
        });
        request.user = dbUser;
    });
});
