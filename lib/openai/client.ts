/**
 * OpenAI Client Configuration
 *
 * This file creates an OpenAI client for generating attraction suggestions.
 * Note: This should only be used in server-side code (API routes, Server Actions)
 * to keep the API key secure.
 */

import OpenAI from 'openai'

// Initialize OpenAI client
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Generate attraction suggestions based on user preferences
 * @param destination - The destination city/location
 * @param preferences - User preferences (e.g., "museums, food, outdoor activities")
 * @param duration - Trip duration in days
 */
export async function generateAttractionSuggestions(
  destination: string,
  preferences: string,
  duration: number
) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are a travel planning assistant. Generate a list of attraction suggestions for a trip.
          Return the response as a JSON array of objects with the following structure:
          [{ "name": "Attraction Name", "description": "Brief description", "category": "Category", "estimatedDuration": "Duration in hours" }]`,
        },
        {
          role: 'user',
          content: `Generate ${duration * 3} attraction suggestions for ${destination}. User preferences: ${preferences}`,
        },
      ],
      response_format: { type: 'json_object' },
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      throw new Error('No content received from OpenAI')
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating attractions:', error)
    throw error
  }
}
