import axios from 'axios'

const GMB_BASE = 'https://mybusiness.googleapis.com/v4'

export async function fetchGoogleReviews(placeId: string, accessToken: string) {
  const res = await axios.get(
    `${GMB_BASE}/accounts/-/locations/${placeId}/reviews`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  )

  return (res.data.reviews ?? []).map((r: any) => ({
    externalId: `google_${r.reviewId}`,
    platform: 'GOOGLE' as const,
    reviewerName: r.reviewer?.displayName ?? null,
    rating: starToNumber(r.starRating),
    body: r.comment ?? '',
    reviewedAt: new Date(r.createTime)
  }))
}

export async function publishGoogleReply(
  placeId: string,
  reviewId: string,
  accessToken: string,
  replyText: string
) {
  await axios.put(
    `${GMB_BASE}/accounts/-/locations/${placeId}/reviews/${reviewId}/reply`,
    { comment: replyText },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  )
}

function starToNumber(star: string): number {
  const map: Record<string, number> = {
    ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5
  }
  return map[star] ?? 3
}
