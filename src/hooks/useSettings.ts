'use client'
import useSWR from 'swr'
import { settings } from '@/lib/api'
import type { Settings } from '@/types'

export function useSettings() {
  const { data, error, isLoading, mutate } = useSWR<Settings>(
    '/settings',
    () => settings.get()
  )
  return { settings: data ?? null, error, isLoading, mutate }
}
