/**
 * Attractions API Route
 *
 * GET /api/attractions?trip_id=xxx - Get all attractions for a trip
 * POST /api/attractions - Create a new attraction
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const tripId = searchParams.get('trip_id')

    if (!tripId) {
      return NextResponse.json(
        { error: 'Missing trip_id parameter' },
        { status: 400 }
      )
    }

    // Get the authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify the trip belongs to the user
    const { data: trip } = await supabase
      .from('trips')
      .select('id')
      .eq('id', tripId)
      .eq('user_id', user.id)
      .single()

    if (!trip) {
      return NextResponse.json({ error: 'Trip not found' }, { status: 404 })
    }

    // Fetch attractions with reservations
    const { data: attractions, error } = await supabase
      .from('attractions')
      .select('*, reservations(*)')
      .eq('trip_id', tripId)
      .order('day', { ascending: true })
      .order('time_slot', { ascending: true })

    if (error) {
      console.error('Error fetching attractions:', error)
      return NextResponse.json(
        { error: 'Failed to fetch attractions' },
        { status: 500 }
      )
    }

    return NextResponse.json({ attractions })
  } catch (error) {
    console.error('Error in GET /api/attractions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      trip_id,
      name,
      description,
      location,
      lat,
      lng,
      time_slot,
      day,
      category,
      estimated_duration,
    } = body

    // Validate input
    if (!trip_id || !name || day === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: trip_id, name, or day' },
        { status: 400 }
      )
    }

    // Verify the trip belongs to the user
    const { data: trip } = await supabase
      .from('trips')
      .select('id')
      .eq('id', trip_id)
      .eq('user_id', user.id)
      .single()

    if (!trip) {
      return NextResponse.json({ error: 'Trip not found' }, { status: 404 })
    }

    // Create the attraction
    const attractionData = {
      trip_id,
      name,
      description,
      location,
      lat,
      lng,
      time_slot,
      day,
      category,
      estimated_duration,
    }

    const { data: attraction, error } = await supabase
      .from('attractions')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .insert(attractionData as any)
      .select()
      .single()

    if (error) {
      console.error('Error creating attraction:', error)
      return NextResponse.json(
        { error: 'Failed to create attraction' },
        { status: 500 }
      )
    }

    return NextResponse.json({ attraction }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/attractions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
