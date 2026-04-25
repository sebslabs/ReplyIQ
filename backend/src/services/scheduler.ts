import * as cron from 'node-cron'
import { prisma } from '../lib/prisma'
import { fetchGoogleReviews } from './google'
import { fetchYelpReviews } from './apify'
import { generateReply, detectSentiment } from './ai'
import { sendNewReviewAlert, sendDailyDigest } from './notifications'

export function startScheduler() {
  // Poll all active locations every hour
  cron.schedule('0 * * * *', async () => {
    console.log('[Scheduler] Starting review poll...')
    const locations = await prisma.location.findMany({
      where: { isActive: true },
      include: { user: { include: { settings: true } } }
    })

    for (const location of locations) {
      try {
        await pollLocationReviews(location)
      } catch (err) {
        console.error(`[Scheduler] Failed for location ${location.id}:`, err)
      }
    }
    console.log('[Scheduler] Poll complete.')
  })

  // Send daily digest at 8am
  cron.schedule('0 8 * * *', async () => {
    await sendDailyDigest()
  })

  // Retry failed publishes every 30 minutes
  cron.schedule('*/30 * * * *', async () => {
    await retryFailedPublishes()
  })
}

async function pollLocationReviews(location: any) {
  const settings = location.user.settings

  // Google reviews
  if (location.googlePlaceId && location.googleToken) {
    const reviews = await fetchGoogleReviews(location.googlePlaceId, location.googleToken)
    for (const review of reviews) {
      await processReview(review, location, settings)
    }
  }

  // Yelp reviews (Growth/Agency plan only)
  if (location.yelpBusinessId && location.user.plan !== 'STARTER') {
    const reviews = await fetchYelpReviews(location.yelpBusinessId)
    for (const review of reviews) {
      await processReview(review, location, settings)
    }
  }
}

async function processReview(rawReview: any, location: any, settings: any) {
  // Skip if already exists
  const exists = await prisma.review.findUnique({
    where: { externalId: rawReview.externalId }
  })
  if (exists) return

  const sentiment = await detectSentiment(rawReview.body, rawReview.rating)

  // Generate AI draft
  const aiDraft = await generateReply({
    reviewBody: rawReview.body,
    reviewerName: rawReview.reviewerName,
    rating: rawReview.rating,
    businessName: location.name,
    tone: settings?.tone ?? 'PROFESSIONAL',
    customInstructions: settings?.customInstructions ?? null,
    language: settings?.language ?? 'en'
  })

  const review = await prisma.review.create({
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
  })

  // Auto-publish if enabled and rating meets threshold
  if (settings?.autoPublish && rawReview.rating >= settings.autoPublishMinRating) {
    await publishReply(review.id)
  }

  // Send alerts
  if (settings?.slackAlerts && settings.slackWebhook) {
    await sendNewReviewAlert(review, location, settings.slackWebhook)
  }
}

async function retryFailedPublishes() {
  // Retry logic for reviews stuck in APPROVED state
  const stuck = await prisma.review.findMany({
    where: { status: 'APPROVED', publishedAt: null },
    take: 10
  })
  for (const review of stuck) {
    try {
      await publishReply(review.id)
    } catch (err) {
      console.error(`[Retry] Failed to publish review ${review.id}:`, err)
    }
  }
}

async function publishReply(reviewId: string) {
  await prisma.review.update({
    where: { id: reviewId },
    data: { status: 'PUBLISHED', publishedAt: new Date() }
  })
}
