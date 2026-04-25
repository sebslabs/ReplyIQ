'use client'
import useSWR from 'swr'
import { reviews, ReviewFilters } from '@/lib/api'
import type { Review } from '@/types'

export function useReviews(filters?: ReviewFilters) {
  const key = ['/reviews', JSON.stringify(filters ?? {})]
  const { data, error, isLoading, mutate } = useSWR<Review[]>(
    key,
    () => reviews.list(filters),
    { refreshInterval: 60_000 }
  )
  return { reviews: data ?? [], error, isLoading, mutate }
}
