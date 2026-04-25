"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchGoogleReviews = fetchGoogleReviews;
exports.publishGoogleReply = publishGoogleReply;
const axios_1 = __importDefault(require("axios"));
const GMB_BASE = 'https://mybusiness.googleapis.com/v4';
async function fetchGoogleReviews(placeId, accessToken) {
    const res = await axios_1.default.get(`${GMB_BASE}/accounts/-/locations/${placeId}/reviews`, { headers: { Authorization: `Bearer ${accessToken}` } });
    return (res.data.reviews ?? []).map((r) => ({
        externalId: `google_${r.reviewId}`,
        platform: 'GOOGLE',
        reviewerName: r.reviewer?.displayName ?? null,
        rating: starToNumber(r.starRating),
        body: r.comment ?? '',
        reviewedAt: new Date(r.createTime)
    }));
}
async function publishGoogleReply(placeId, reviewId, accessToken, replyText) {
    await axios_1.default.put(`${GMB_BASE}/accounts/-/locations/${placeId}/reviews/${reviewId}/reply`, { comment: replyText }, { headers: { Authorization: `Bearer ${accessToken}` } });
}
function starToNumber(star) {
    const map = {
        ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5
    };
    return map[star] ?? 3;
}
