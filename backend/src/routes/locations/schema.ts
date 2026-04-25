import { z } from 'zod'

export const createLocationSchema = z.object({
  name: z.string().min(1),
  address: z.string().optional(),
  googlePlaceId: z.string().optional(),
  yelpBusinessId: z.string().optional(),
  tripadvisorId: z.string().optional(),
})

export const updateLocationSchema = z.object({
  name: z.string().min(1).optional(),
  address: z.string().optional(),
  isActive: z.boolean().optional(),
})

export const connectGoogleSchema = z.object({
  googlePlaceId: z.string(),
  googleToken: z.string(),
})

export const connectYelpSchema = z.object({
  yelpBusinessId: z.string(),
})

export const connectTripadvisorSchema = z.object({
  tripadvisorId: z.string(),
})
