"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.startScheduler = startScheduler;
const cron = __importStar(require("node-cron"));
const prisma_1 = require("../lib/prisma");
const google_1 = require("./google");
const apify_1 = require("./apify");
const ai_1 = require("./ai");
const notifications_1 = require("./notifications");
function startScheduler() {
    // Poll all active locations every hour
    cron.schedule('0 * * * *', async () => {
        console.log('[Scheduler] Starting review poll...');
        const locations = await prisma_1.prisma.location.findMany({
            where: { isActive: true },
            include: { user: { include: { settings: true } } }
        });
        for (const location of locations) {
            try {
                await pollLocationReviews(location);
            }
            catch (err) {
                console.error(`[Scheduler] Failed for location ${location.id}:`, err);
            }
        }
        console.log('[Scheduler] Poll complete.');
    });
    // Send daily digest at 8am
    cron.schedule('0 8 * * *', async () => {
        await (0, notifications_1.sendDailyDigest)();
    });
    // Retry failed publishes every 30 minutes
    cron.schedule('*/30 * * * *', async () => {
        await retryFailedPublishes();
    });
}
async function pollLocationReviews(location) {
    const settings = location.user.settings;
    // Google reviews
    if (location.googlePlaceId && location.googleToken) {
        const reviews = await (0, google_1.fetchGoogleReviews)(location.googlePlaceId, location.googleToken);
        for (const review of reviews) {
            await processReview(review, location, settings);
        }
    }
    // Yelp reviews (Growth/Agency plan only)
    if (location.yelpBusinessId && location.user.plan !== 'STARTER') {
        const reviews = await (0, apify_1.fetchYelpReviews)(location.yelpBusinessId);
        for (const review of reviews) {
            await processReview(review, location, settings);
        }
    }
}
async function processReview(rawReview, location, settings) {
    // Skip if already exists
    const exists = await prisma_1.prisma.review.findUnique({
        where: { externalId: rawReview.externalId }
    });
    if (exists)
        return;
    const sentiment = await (0, ai_1.detectSentiment)(rawReview.body, rawReview.rating);
    // Generate AI draft
    const aiDraft = await (0, ai_1.generateReply)({
        reviewBody: rawReview.body,
        reviewerName: rawReview.reviewerName,
        rating: rawReview.rating,
        businessName: location.name,
        tone: settings?.tone ?? 'PROFESSIONAL',
        customInstructions: settings?.customInstructions ?? null,
        language: settings?.language ?? 'en'
    });
    const review = await prisma_1.prisma.review.create({
        data: {
            locationId: location.id,
            platform: rawReview.platform,
            externalId: rawReview.externalId,
            reviewerName: rawReview.reviewerName,
            rating: rawReview.rating,
            body: rawReview.body,
            reviewedAt: rawReview.reviewedAt,
            sentiment,
            status: 'DRAFT_READY',
            aiDraft
        }
    });
    // Auto-publish if enabled and rating meets threshold
    if (settings?.autoPublish && rawReview.rating >= settings.autoPublishMinRating) {
        await publishReply(review.id);
    }
    // Send alerts
    if (settings?.slackAlerts && settings.slackWebhook) {
        await (0, notifications_1.sendNewReviewAlert)(review, location, settings.slackWebhook);
    }
}
async function retryFailedPublishes() {
    // Retry logic for reviews stuck in APPROVED state
    const stuck = await prisma_1.prisma.review.findMany({
        where: { status: 'APPROVED', publishedAt: null },
        take: 10
    });
    for (const review of stuck) {
        try {
            await publishReply(review.id);
        }
        catch (err) {
            console.error(`[Retry] Failed to publish review ${review.id}:`, err);
        }
    }
}
async function publishReply(reviewId) {
    await prisma_1.prisma.review.update({
        where: { id: reviewId },
        data: { status: 'PUBLISHED', publishedAt: new Date() }
    });
}
