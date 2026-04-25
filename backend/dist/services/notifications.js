"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendNewReviewAlert = sendNewReviewAlert;
exports.sendDailyDigest = sendDailyDigest;
const resend_1 = require("resend");
const axios_1 = __importDefault(require("axios"));
const prisma_1 = require("../lib/prisma");
const resend = new resend_1.Resend(process.env.RESEND_API_KEY);
async function sendNewReviewAlert(review, location, slackWebhook) {
    const emoji = review.rating >= 4 ? '⭐' : review.rating === 3 ? '😐' : '⚠️';
    await axios_1.default.post(slackWebhook, {
        text: `${emoji} New ${review.rating}★ review on ${review.platform} for *${location.name}*`,
        blocks: [
            {
                type: 'section',
                text: {
                    type: 'mrkdwn',
                    text: `${emoji} *New ${review.rating}★ ${review.platform} review*\n>${review.body.slice(0, 200)}`
                }
            },
            {
                type: 'actions',
                elements: [{
                        type: 'button',
                        text: { type: 'plain_text', text: 'View & Reply' },
                        url: `${process.env.FRONTEND_URL}/dashboard/reviews`
                    }]
            }
        ]
    });
}
async function sendDailyDigest() {
    const yesterday = new Date(Date.now() - 86400000);
    const reviews = await prisma_1.prisma.review.findMany({
        where: { createdAt: { gte: yesterday } },
        include: { location: { include: { user: { include: { settings: true } } } } }
    });
    const grouped = groupByUser(reviews);
    const entries = Object.entries(grouped);
    for (const [userId, userReviews] of entries) {
        const user = userReviews[0].location.user;
        if (!user.settings?.dailyDigest)
            continue;
        await resend.emails.send({
            from: 'ReplyIQ <digest@replyiq.com>',
            to: user.email,
            subject: `Your daily review digest — ${userReviews.length} new reviews`,
            html: buildDigestEmail(userReviews, user.name)
        });
    }
}
function groupByUser(reviews) {
    return reviews.reduce((acc, r) => {
        const uid = r.location.userId;
        acc[uid] = acc[uid] ?? [];
        acc[uid].push(r);
        return acc;
    }, {});
}
function buildDigestEmail(reviews, name) {
    return `
    <h2>Hi ${name ?? 'there'},</h2>
    <p>You received <strong>${reviews.length} new reviews</strong> in the last 24 hours.</p>
    <p>${reviews.filter(r => r.status === 'DRAFT_READY').length} are waiting for your approval.</p>
    <a href="${process.env.FRONTEND_URL}/dashboard/reviews"
       style="background:#6366f1;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none">
      View Reviews
    </a>
  `;
}
