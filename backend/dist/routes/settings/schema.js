"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSettingsSchema = void 0;
const zod_1 = require("zod");
exports.updateSettingsSchema = zod_1.z.object({
    tone: zod_1.z.enum(['PROFESSIONAL', 'FRIENDLY', 'FORMAL']).optional(),
    customInstructions: zod_1.z.string().optional(),
    language: zod_1.z.string().optional(),
    autoPublish: zod_1.z.boolean().optional(),
    autoPublishMinRating: zod_1.z.number().min(1).max(5).optional(),
    emailAlerts: zod_1.z.boolean().optional(),
    slackWebhook: zod_1.z.string().optional(),
    slackAlerts: zod_1.z.boolean().optional(),
    dailyDigest: zod_1.z.boolean().optional(),
    weeklyDigest: zod_1.z.boolean().optional(),
});
