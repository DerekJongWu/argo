/**
 * Application Type Definitions
 *
 * This file contains TypeScript types and interfaces used throughout the application.
 */

import { Database } from './database'

// Helper types to extract table types
export type Trip = Database['public']['Tables']['trips']['Row']
export type TripInsert = Database['public']['Tables']['trips']['Insert']
export type TripUpdate = Database['public']['Tables']['trips']['Update']

export type Attraction = Database['public']['Tables']['attractions']['Row']
export type AttractionInsert = Database['public']['Tables']['attractions']['Insert']
export type AttractionUpdate = Database['public']['Tables']['attractions']['Update']

export type Reservation = Database['public']['Tables']['reservations']['Row']
export type ReservationInsert = Database['public']['Tables']['reservations']['Insert']
export type ReservationUpdate = Database['public']['Tables']['reservations']['Update']

// Extended types for UI components
export interface AttractionWithReservation extends Attraction {
  reservation?: Reservation
}

export interface TripWithAttractions extends Trip {
  attractions: AttractionWithReservation[]
}

// Calendar event type for react-big-calendar
export interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  resource?: {
    attraction: Attraction
    reservation?: Reservation
  }
}

// Mapbox marker type
export interface MapMarker {
  id: string
  lat: number
  lng: number
  name: string
  description?: string
  category?: string
}

// AI suggestion type
export interface AISuggestion {
  name: string
  description: string
  category: string
  estimatedDuration: string
}

// Form types
export interface CreateTripForm {
  title: string
  destination: string
  startDate: string
  endDate: string
}

export interface CreateAttractionForm {
  tripId: string
  name: string
  description?: string
  location?: string
  lat?: number
  lng?: number
  timeSlot?: string
  day: number
  category?: string
  estimatedDuration?: string
}

export interface CreateReservationForm {
  attractionId: string
  time: string
  restaurantName: string
  notes?: string
  confirmationNumber?: string
}
