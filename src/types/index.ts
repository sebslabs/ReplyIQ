export type Plan = 'STARTER' | 'GROWTH' | 'AGENCY'
export type Platform = 'GOOGLE' | 'YELP' | 'TRIPADVISOR'
export type ReviewStatus = 'PENDING' | 'DRAFT_READY' | 'APPROVED' | 'PUBLISHED' | 'IGNORED'
export type Sentiment = 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE'
export type Tone = 'PROFESSIONAL' | 'FRIENDLY' | 'FORMAL'

export interface User {
  id: string
  supabaseId: string
  email: string
  name: string | null
  plan: Plan
  createdAt: string
}

export interface Location {
  id: string
  userId: string
  name: string
  address: string | null
  googlePlaceId: string | null
  googleToken: string | null
  yelpBusinessId: string | null
  tripadvisorId: string | null
  isActive: boolean
  createdAt: string
  _count?: { reviews: number }
}

export interface Review {
  id: string
  locationId: string
  location: Location
  platform: Platform
  externalId: string
  reviewerName: string | null
  rating: number
  body: string
  reviewedAt: string
  sentiment: Sentiment | null
  status: ReviewStatus
  aiDraft: string | null
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Settings {
  id: string
  userId: string
  tone: Tone
  customInstructions: string | null
  language: string
  autoPublish: boolean
  autoPublishMinRating: number
  emailAlerts: boolean
  slackWebhook: string | null
  slackAlerts: boolean
  dailyDigest: boolean
  weeklyDigest: boolean
}
