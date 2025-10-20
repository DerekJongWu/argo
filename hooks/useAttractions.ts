/**
 * useAttractions Hook
 *
 * Custom hook for managing attractions using TanStack Query.
 * Provides methods to fetch, create, update, and delete attractions.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Attraction, AttractionInsert } from '@/types'

export function useAttractions(tripId: string | null) {
  const queryClient = useQueryClient()

  // Fetch attractions for a specific trip
  const { data, isLoading, error } = useQuery({
    queryKey: ['attractions', tripId],
    queryFn: async () => {
      if (!tripId) return []
      const response = await fetch(`/api/attractions?trip_id=${tripId}`)
      if (!response.ok) {
        throw new Error('Failed to fetch attractions')
      }
      const data = await response.json()
      return data.attractions as Attraction[]
    },
    enabled: !!tripId, // Only run query if tripId is provided
  })

  // Create a new attraction
  const createAttraction = useMutation({
    mutationFn: async (attractionData: AttractionInsert) => {
      const response = await fetch('/api/attractions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attractionData),
      })
      if (!response.ok) {
        throw new Error('Failed to create attraction')
      }
      const data = await response.json()
      return data.attraction as Attraction
    },
    onSuccess: () => {
      // Invalidate and refetch attractions for this trip
      queryClient.invalidateQueries({ queryKey: ['attractions', tripId] })
    },
  })

  return {
    attractions: data,
    isLoading,
    error,
    createAttraction: createAttraction.mutate,
    isCreating: createAttraction.isPending,
  }
}
