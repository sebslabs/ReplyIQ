import { z } from 'zod'

export const getReviewsSchema = z.object({
  platform: z.enum(['GOOGLE', 'YELP', 'TRIPADVISOR']).optional(),
  rating: z.string().optional(), // Query params are strings
  status: z.enum(['PENDING', 'DRAFT_READY', 'APPROVED', 'PUBLISHED', 'IGNORED']).optional(),
  locationId: z.string().optional(),
})

export const updateReviewStatusSchema = z.object({
  status: z.enum(['APPROVED', 'IGNORED']),
})
