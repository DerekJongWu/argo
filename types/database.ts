/**
 * Database Type Definitions
 *
 * This file contains TypeScript types for the Supabase database schema.
 * These types should be kept in sync with your actual database schema.
 *
 * To auto-generate these types from your Supabase database, run:
 * npx supabase gen types typescript --project-id <project-id> > types/database.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      trips: {
        Row: {
          id: string
          user_id: string
          title: string
          destination: string
          start_date: string
          end_date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          destination: string
          start_date: string
          end_date: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          destination?: string
          start_date?: string
          end_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      attractions: {
        Row: {
          id: string
          trip_id: string
          name: string
          description: string | null
          location: string | null
          lat: number | null
          lng: number | null
          time_slot: string | null
          day: number
          category: string | null
          estimated_duration: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          name: string
          description?: string | null
          location?: string | null
          lat?: number | null
          lng?: number | null
          time_slot?: string | null
          day: number
          category?: string | null
          estimated_duration?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          name?: string
          description?: string | null
          location?: string | null
          lat?: number | null
          lng?: number | null
          time_slot?: string | null
          day?: number
          category?: string | null
          estimated_duration?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      reservations: {
        Row: {
          id: string
          attraction_id: string
          time: string
          restaurant_name: string
          notes: string | null
          confirmation_number: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          attraction_id: string
          time: string
          restaurant_name: string
          notes?: string | null
          confirmation_number?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          attraction_id?: string
          time?: string
          restaurant_name?: string
          notes?: string | null
          confirmation_number?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
