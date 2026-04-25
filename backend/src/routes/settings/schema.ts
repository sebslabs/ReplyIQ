import { z } from 'zod'

export const updateSettingsSchema = z.object({
  tone: z.enum(['PROFESSIONAL', 'FRIENDLY', 'FORMAL']).optional(),
  customInstructions: z.string().optional(),
  language: z.string().optional(),
  autoPublish: z.boolean().optional(),
  autoPublishMinRating: z.number().min(1).max(5).optional(),
  emailAlerts: z.boolean().optional(),
  slackWebhook: z.string().optional(),
  slackAlerts: z.boolean().optional(),
  dailyDigest: z.boolean().optional(),
  weeklyDigest: z.boolean().optional(),
})
