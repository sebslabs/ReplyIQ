import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001',
  withCredentials: true,
})

api.interceptors.request.use(async (config) => {
  const { createClient } = await import('./auth')
  const supabase = createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})

// ── LOCATIONS ──────────────────────────────────────────────────────────────

export const locations = {
  list: () => api.get('/locations').then((r) => r.data),

  create: (data: { name: string; address?: string }) =>
    api.post('/locations', data).then((r) => r.data),

  update: (id: string, data: { name?: string; address?: string; isActive?: boolean }) =>
    api.patch(`/locations/${id}`, data).then((r) => r.data),

  delete: (id: string) => api.delete(`/locations/${id}`).then((r) => r.data),

  connectGoogle: (id: string, data: { googlePlaceId: string; googleToken: string }) =>
    api.post(`/locations/${id}/google`, data).then((r) => r.data),

  connectYelp: (id: string, data: { yelpBusinessId: string }) =>
    api.post(`/locations/${id}/yelp`, data).then((r) => r.data),

  connectTripadvisor: (id: string, data: { tripadvisorId: string }) =>
    api.post(`/locations/${id}/tripadvisor`, data).then((r) => r.data),
}

// ── REVIEWS ────────────────────────────────────────────────────────────────

export interface ReviewFilters {
  platform?: 'GOOGLE' | 'YELP' | 'TRIPADVISOR'
  status?: 'PENDING' | 'DRAFT_READY' | 'APPROVED' | 'PUBLISHED' | 'IGNORED'
  rating?: number
  locationId?: string
}

export const reviews = {
  list: (params?: ReviewFilters) =>
    api.get('/reviews', { params }).then((r) => r.data),

  get: (id: string) => api.get(`/reviews/${id}`).then((r) => r.data),

  updateStatus: (id: string, status: 'APPROVED' | 'IGNORED') =>
    api.patch(`/reviews/${id}`, { status }).then((r) => r.data),

  regenerate: (id: string) =>
    api.post(`/reviews/${id}/regenerate`).then((r) => r.data),
}

// ── REPLIES ────────────────────────────────────────────────────────────────

export const replies = {
  publish: (reviewId: string, replyText?: string) =>
    api
      .post(`/replies/${reviewId}/publish`, replyText ? { replyText } : undefined)
      .then((r) => r.data),

  saveDraft: (reviewId: string, draft: string) =>
    api.post(`/replies/${reviewId}/draft`, { draft }).then((r) => r.data),
}

// ── SETTINGS ───────────────────────────────────────────────────────────────

export interface SettingsPayload {
  tone?: 'PROFESSIONAL' | 'FRIENDLY' | 'FORMAL'
  customInstructions?: string
  language?: string
  autoPublish?: boolean
  autoPublishMinRating?: number
  emailAlerts?: boolean
  slackWebhook?: string
  slackAlerts?: boolean
  dailyDigest?: boolean
  weeklyDigest?: boolean
}

export const settings = {
  get: () => api.get('/settings').then((r) => r.data),

  update: (data: SettingsPayload) =>
    api.patch('/settings', data).then((r) => r.data),

  testSlack: (slackWebhook: string) =>
    api.post('/settings/slack/test', { slackWebhook }).then((r) => r.data),
}

export default api
