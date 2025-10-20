/**
 * AI Suggestions API Route
 *
 * POST /api/suggestions
 * Generates attraction suggestions using OpenAI based on user preferences.
 */

import { NextRequest, NextResponse } from 'next/server'
import { generateAttractionSuggestions } from '@/lib/openai/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { destination, preferences, duration } = body

    // Validate input
    if (!destination || !preferences || !duration) {
      return NextResponse.json(
        { error: 'Missing required fields: destination, preferences, or duration' },
        { status: 400 }
      )
    }

    // Generate suggestions using OpenAI
    const suggestions = await generateAttractionSuggestions(
      destination,
      preferences,
      duration
    )

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Error generating suggestions:', error)
    return NextResponse.json(
      { error: 'Failed to generate suggestions' },
      { status: 500 }
    )
  }
}
