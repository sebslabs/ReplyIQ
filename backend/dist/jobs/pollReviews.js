"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pollAllReviews = pollAllReviews;
const prisma_1 = require("../lib/prisma");
// pollReviews logic is currently in src/services/scheduler.ts pollLocationReviews
async function pollAllReviews() {
    const locations = await prisma_1.prisma.location.findMany({
        where: { isActive: true },
        include: { user: { include: { settings: true } } }
    });
    // logic...
}
