"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateReply = generateReply;
exports.detectSentiment = detectSentiment;
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
const client = new sdk_1.default({ apiKey: process.env.ANTHROPIC_API_KEY });
async function generateReply(input) {
    const toneMap = {
        PROFESSIONAL: 'professional and courteous',
        FRIENDLY: 'warm and conversational',
        FORMAL: 'formal and authoritative'
    };
    const systemPrompt = `You are a review response assistant for ${input.businessName}.
Write a reply to a customer review.
Tone: ${toneMap[input.tone]}.
Language: ${input.language}.
Keep replies under 150 words.
Never offer refunds or discounts in public replies.
Never be defensive.
${input.customInstructions ? `Additional instructions: ${input.customInstructions}` : ''}
Respond with only the reply text, no preamble.`;
    const userPrompt = `${input.reviewerName ? `Reviewer: ${input.reviewerName}` : 'Anonymous reviewer'}
Rating: ${input.rating}/5 stars
Review: "${input.reviewBody}"

Write a reply to this review.`;
    const message = await client.messages.create({
        model: 'claude-haiku-4-5',
        max_tokens: 300,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
    });
    const content = message.content[0];
    if (content.type !== 'text')
        throw new Error('Unexpected response type');
    return content.text.trim();
}
async function detectSentiment(reviewBody, rating) {
    if (rating >= 4)
        return 'POSITIVE';
    if (rating === 3)
        return 'NEUTRAL';
    return 'NEGATIVE';
}
