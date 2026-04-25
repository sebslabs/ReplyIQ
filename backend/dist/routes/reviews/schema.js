"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateReviewStatusSchema = exports.getReviewsSchema = void 0;
const zod_1 = require("zod");
exports.getReviewsSchema = zod_1.z.object({
    platform: zod_1.z.enum(['GOOGLE', 'YELP', 'TRIPADVISOR']).optional(),
    rating: zod_1.z.string().optional(), // Query params are strings
    status: zod_1.z.enum(['PENDING', 'DRAFT_READY', 'APPROVED', 'PUBLISHED', 'IGNORED']).optional(),
    locationId: zod_1.z.string().optional(),
});
exports.updateReviewStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(['APPROVED', 'IGNORED']),
});
