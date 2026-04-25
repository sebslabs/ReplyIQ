'use client'
import useSWR from 'swr'
import { locations } from '@/lib/api'
import type { Location } from '@/types'

export function useLocations() {
  const { data, error, isLoading, mutate } = useSWR<Location[]>(
    '/locations',
    () => locations.list(),
    { refreshInterval: 120_000 }
  )
  return { locations: data ?? [], error, isLoading, mutate }
}
