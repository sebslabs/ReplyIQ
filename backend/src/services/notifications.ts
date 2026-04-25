import { Resend } from 'resend'
import axios from 'axios'
import { prisma } from '../lib/prisma'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendNewReviewAlert(
  review: any,
  location: any,
  slackWebhook: string
) {
  const emoji = review.rating >= 4 ? '⭐' : review.rating === 3 ? '😐' : '⚠️'
  await axios.post(slackWebhook, {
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
  })
}

export async function sendDailyDigest() {
  const yesterday = new Date(Date.now() - 86400000)
  const reviews = await prisma.review.findMany({
    where: { createdAt: { gte: yesterday } },
    include: { location: { include: { user: { include: { settings: true } } } } }
  })

  const grouped = groupByUser(reviews)
  const entries = Object.entries(grouped) as [string, any[]][]

  for (const [userId, userReviews] of entries) {
    const user = userReviews[0].location.user
    if (!user.settings?.dailyDigest) continue

    await resend.emails.send({
      from: 'ReplyIQ <digest@replyiq.com>',
      to: user.email,
      subject: `Your daily review digest — ${userReviews.length} new reviews`,
      html: buildDigestEmail(userReviews, user.name)
    })
  }
}

function groupByUser(reviews: any[]) {
  return reviews.reduce((acc, r) => {
    const uid = r.location.userId
    acc[uid] = acc[uid] ?? []
    acc[uid].push(r)
    return acc
  }, {} as Record<string, any[]>)
}

function buildDigestEmail(reviews: any[], name: string | null) {
  return `
    <h2>Hi ${name ?? 'there'},</h2>
    <p>You received <strong>${reviews.length} new reviews</strong> in the last 24 hours.</p>
    <p>${reviews.filter(r => r.status === 'DRAFT_READY').length} are waiting for your approval.</p>
    <a href="${process.env.FRONTEND_URL}/dashboard/reviews"
       style="background:#6366f1;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none">
      View Reviews
    </a>
  `
}
