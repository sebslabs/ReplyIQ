export * from '@prisma/client'

export interface RawReview {
  externalId: string
  platform: 'GOOGLE' | 'YELP' | 'TRIPADVISOR'
  reviewerName: string | null
  rating: number
  body: string
  reviewedAt: Date
}
