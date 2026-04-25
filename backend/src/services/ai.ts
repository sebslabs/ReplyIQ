import Anthropic from '@anthropic-ai/sdk'
import { Tone, Sentiment } from '@prisma/client'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

interface GenerateReplyInput {
  reviewBody: string
  reviewerName: string | null
  rating: number
  businessName: string
  tone: Tone
  customInstructions: string | null
  language: string
}

export async function generateReply(input: GenerateReplyInput): Promise<string> {
  const toneMap = {
    PROFESSIONAL: 'professional and courteous',
    FRIENDLY: 'warm and conversational',
    FORMAL: 'formal and authoritative'
  }

  const systemPrompt = `You are a review response assistant for ${input.businessName}.
Write a reply to a customer review.
Tone: ${toneMap[input.tone]}.
Language: ${input.language}.
Keep replies under 150 words.
Never offer refunds or discounts in public replies.
Never be defensive.
${input.customInstructions ? `Additional instructions: ${input.customInstructions}` : ''}
Respond with only the reply text, no preamble.`

  const userPrompt = `${input.reviewerName ? `Reviewer: ${input.reviewerName}` : 'Anonymous reviewer'}
Rating: ${input.rating}/5 stars
Review: "${input.reviewBody}"

Write a reply to this review.`

  const message = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 300,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }]
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')
  return content.text.trim()
}

export async function detectSentiment(reviewBody: string, rating: number): Promise<Sentiment> {
  if (rating >= 4) return 'POSITIVE'
  if (rating === 3) return 'NEUTRAL'
  return 'NEGATIVE'
}
