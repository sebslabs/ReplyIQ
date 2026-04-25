import axios from 'axios'

const APIFY_BASE = 'https://api.apify.com/v2'
const APIFY_TOKEN = process.env.APIFY_API_TOKEN

export async function fetchYelpReviews(businessId: string) {
  const run = await axios.post(
    `${APIFY_BASE}/acts/compass~yelp-scraper/runs?token=${APIFY_TOKEN}`,
    { businessIds: [businessId], maxReviews: 20 }
  )

  const runId = run.data.data.id
  await waitForRun(runId)

  const items = await axios.get(
    `${APIFY_BASE}/actor-runs/${runId}/dataset/items?token=${APIFY_TOKEN}`
  )

  return (items.data ?? []).map((r: any) => ({
    externalId: `yelp_${r.id}`,
    platform: 'YELP' as const,
    reviewerName: r.userName ?? null,
    rating: r.rating,
    body: r.text ?? '',
    reviewedAt: new Date(r.date)
  }))
}

export async function fetchTripadvisorReviews(locationId: string) {
  const run = await axios.post(
    `${APIFY_BASE}/acts/maxcopell~tripadvisor-reviews/runs?token=${APIFY_TOKEN}`,
    { locationIds: [locationId], maxReviews: 20 }
  )

  const runId = run.data.data.id
  await waitForRun(runId)

  const items = await axios.get(
    `${APIFY_BASE}/actor-runs/${runId}/dataset/items?token=${APIFY_TOKEN}`
  )

  return (items.data ?? []).map((r: any) => ({
    externalId: `tripadvisor_${r.id}`,
    platform: 'TRIPADVISOR' as const,
    reviewerName: r.username ?? null,
    rating: r.rating,
    body: r.text ?? '',
    reviewedAt: new Date(r.publishedDate)
  }))
}

async function waitForRun(runId: string, maxWait = 60000) {
  const start = Date.now()
  while (Date.now() - start < maxWait) {
    const status = await axios.get(
      `${APIFY_BASE}/actor-runs/${runId}?token=${APIFY_TOKEN}`
    )
    if (status.data.data.status === 'SUCCEEDED') return
    await new Promise(r => setTimeout(r, 3000))
  }
  throw new Error(`Apify run ${runId} timed out`)
}
