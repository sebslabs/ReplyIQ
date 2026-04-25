import { z } from 'zod'

export const publishReplySchema = z.object({
  replyText: z.string().min(1).optional(),
})

export const saveDraftSchema = z.object({
  draft: z.string().min(1),
})
