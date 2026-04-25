"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchYelpReviews = fetchYelpReviews;
exports.fetchTripadvisorReviews = fetchTripadvisorReviews;
const axios_1 = __importDefault(require("axios"));
const APIFY_BASE = 'https://api.apify.com/v2';
const APIFY_TOKEN = process.env.APIFY_API_TOKEN;
async function fetchYelpReviews(businessId) {
    const run = await axios_1.default.post(`${APIFY_BASE}/acts/compass~yelp-scraper/runs?token=${APIFY_TOKEN}`, { businessIds: [businessId], maxReviews: 20 });
    const runId = run.data.data.id;
    await waitForRun(runId);
    const items = await axios_1.default.get(`${APIFY_BASE}/actor-runs/${runId}/dataset/items?token=${APIFY_TOKEN}`);
    return (items.data ?? []).map((r) => ({
        externalId: `yelp_${r.id}`,
        platform: 'YELP',
        reviewerName: r.userName ?? null,
        rating: r.rating,
        body: r.text ?? '',
        reviewedAt: new Date(r.date)
    }));
}
async function fetchTripadvisorReviews(locationId) {
    const run = await axios_1.default.post(`${APIFY_BASE}/acts/maxcopell~tripadvisor-reviews/runs?token=${APIFY_TOKEN}`, { locationIds: [locationId], maxReviews: 20 });
    const runId = run.data.data.id;
    await waitForRun(runId);
    const items = await axios_1.default.get(`${APIFY_BASE}/actor-runs/${runId}/dataset/items?token=${APIFY_TOKEN}`);
    return (items.data ?? []).map((r) => ({
        externalId: `tripadvisor_${r.id}`,
        platform: 'TRIPADVISOR',
        reviewerName: r.username ?? null,
        rating: r.rating,
        body: r.text ?? '',
        reviewedAt: new Date(r.publishedDate)
    }));
}
async function waitForRun(runId, maxWait = 60000) {
    const start = Date.now();
    while (Date.now() - start < maxWait) {
        const status = await axios_1.default.get(`${APIFY_BASE}/actor-runs/${runId}?token=${APIFY_TOKEN}`);
        if (status.data.data.status === 'SUCCEEDED')
            return;
        await new Promise(r => setTimeout(r, 3000));
    }
    throw new Error(`Apify run ${runId} timed out`);
}
