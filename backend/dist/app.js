"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const rate_limit_1 = __importDefault(require("@fastify/rate-limit"));
const prisma_1 = require("./plugins/prisma");
const auth_1 = require("./plugins/auth");
const auth_2 = __importDefault(require("./routes/auth"));
const locations_1 = __importDefault(require("./routes/locations"));
const reviews_1 = __importDefault(require("./routes/reviews"));
const replies_1 = __importDefault(require("./routes/replies"));
const settings_1 = __importDefault(require("./routes/settings"));
const billing_1 = __importDefault(require("./routes/billing"));
const google_1 = __importDefault(require("./routes/webhooks/google"));
const scheduler_1 = require("./services/scheduler");
async function buildApp() {
    const app = (0, fastify_1.default)({
        logger: { level: process.env.NODE_ENV === 'production' ? 'error' : 'info' }
    });
    await app.register(cors_1.default, {
        origin: [
            process.env.FRONTEND_URL ?? 'http://localhost:3000',
            'http://localhost:3000',
        ],
        credentials: true,
    });
    await app.register(rate_limit_1.default, { max: 100, timeWindow: '1 minute' });
    await app.register(prisma_1.prismaPlugin);
    await app.register(auth_1.authPlugin);
    app.get('/health', async () => ({ ok: true, ts: Date.now() }));
    await app.register(auth_2.default, { prefix: '/auth' });
    await app.register(locations_1.default, { prefix: '/locations' });
    await app.register(reviews_1.default, { prefix: '/reviews' });
    await app.register(replies_1.default, { prefix: '/replies' });
    await app.register(settings_1.default, { prefix: '/settings' });
    await app.register(billing_1.default, { prefix: '/billing' });
    await app.register(google_1.default, { prefix: '/webhooks' });
    (0, scheduler_1.startScheduler)();
    return app;
}
