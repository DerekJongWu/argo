/**
 * useTrips Hook
 *
 * Custom hook for managing trips using TanStack Query.
 * Provides methods to fetch, create, update, and delete trips.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Trip, TripInsert } from '@/types'

export function useTrips() {
  const queryClient = useQueryClient()

  // Fetch all trips
  const { data, isLoading, error } = useQuery({
    queryKey: ['trips'],
    queryFn: async () => {
      const response = await fetch('/api/trips')
      if (!response.ok) {
        throw new Error('Failed to fetch trips')
      }
      const data = await response.json()
      return data.trips as Trip[]
    },
  })

  // Create a new trip
  const createTrip = useMutation({
    mutationFn: async (tripData: TripInsert) => {
      const response = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tripData),
      })
      if (!response.ok) {
        throw new Error('Failed to create trip')
      }
      const data = await response.json()
      return data.trip as Trip
    },
    onSuccess: () => {
      // Invalidate and refetch trips
      queryClient.invalidateQueries({ queryKey: ['trips'] })
    },
  })

  return {
    trips: data,
    isLoading,
    error,
    createTrip: createTrip.mutate,
    isCreating: createTrip.isPending,
  }
}
