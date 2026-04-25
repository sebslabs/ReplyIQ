import { prisma } from '../lib/prisma'
// pollReviews logic is currently in src/services/scheduler.ts pollLocationReviews
export async function pollAllReviews() {
  const locations = await prisma.location.findMany({
    where: { isActive: true },
    include: { user: { include: { settings: true } } }
  })
  // logic...
}
