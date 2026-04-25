"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectTripadvisorSchema = exports.connectYelpSchema = exports.connectGoogleSchema = exports.updateLocationSchema = exports.createLocationSchema = void 0;
const zod_1 = require("zod");
exports.createLocationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    address: zod_1.z.string().optional(),
    googlePlaceId: zod_1.z.string().optional(),
    yelpBusinessId: zod_1.z.string().optional(),
    tripadvisorId: zod_1.z.string().optional(),
});
exports.updateLocationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    address: zod_1.z.string().optional(),
    isActive: zod_1.z.boolean().optional(),
});
exports.connectGoogleSchema = zod_1.z.object({
    googlePlaceId: zod_1.z.string(),
    googleToken: zod_1.z.string(),
});
exports.connectYelpSchema = zod_1.z.object({
    yelpBusinessId: zod_1.z.string(),
});
exports.connectTripadvisorSchema = zod_1.z.object({
    tripadvisorId: zod_1.z.string(),
});
