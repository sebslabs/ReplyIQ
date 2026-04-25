"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveDraftSchema = exports.publishReplySchema = void 0;
const zod_1 = require("zod");
exports.publishReplySchema = zod_1.z.object({
    replyText: zod_1.z.string().min(1).optional(),
});
exports.saveDraftSchema = zod_1.z.object({
    draft: zod_1.z.string().min(1),
});
