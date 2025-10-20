# Travel Itinerary Planner

An AI-powered travel itinerary planning application built with Next.js 14, featuring interactive maps, calendar views, and drag-and-drop functionality for organizing your perfect trip.

## Features

- **AI-Powered Suggestions**: Generate personalized attraction recommendations using OpenAI
- **Interactive Maps**: Visualize your itinerary with Mapbox GL JS and geo-located attractions
- **Flexible Planning**: Organize trips with calendar views (week/daily) and drag-and-drop scheduling
- **Reservation Management**: Add and tag reservations with time, restaurant name, and notes
- **User Authentication**: Secure login and signup with Supabase Auth
- **Real-time Updates**: Optimistic UI updates with TanStack Query

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase
- **Maps**: Mapbox GL JS
- **AI**: OpenAI API
- **State Management**: TanStack Query
- **Drag & Drop**: @dnd-kit
- **Calendar**: React Big Calendar
- **Date Utilities**: date-fns

## Project Structure

```
argo/
├── app/                      # Next.js App Router
│   ├── api/                  # API route handlers
│   │   ├── attractions/      # Attraction endpoints
│   │   ├── suggestions/      # AI suggestion endpoints
│   │   └── trips/            # Trip endpoints
│   ├── globals.css           # Global styles and Tailwind directives
│   ├── layout.tsx            # Root layout with providers
│   ├── page.tsx              # Home page
│   └── providers.tsx         # Client-side providers (TanStack Query)
├── components/               # Reusable React components
│   ├── auth/                 # Authentication components
│   ├── calendar/             # Calendar view components
│   ├── drag-drop/            # Drag and drop components
│   ├── map/                  # Map components
│   └── ui/                   # UI components (Navigation, etc.)
├── hooks/                    # Custom React hooks
│   ├── useAttractions.ts     # Attractions data management
│   └── useTrips.ts           # Trips data management
├── lib/                      # Utilities and configurations
│   ├── openai/               # OpenAI client and functions
│   ├── supabase/             # Supabase client configurations
│   │   ├── client.ts         # Browser client
│   │   ├── server.ts         # Server client
│   │   └── middleware.ts     # Middleware client
│   └── utils/                # Utility functions
├── types/                    # TypeScript type definitions
│   ├── database.ts           # Supabase database types
│   └── index.ts              # Application types
├── middleware.ts             # Next.js middleware for auth
├── tailwind.config.ts        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

## Database Schema

The application uses the following Supabase database schema:

### Tables

**trips**
- `id` (uuid, primary key)
- `user_id` (uuid, foreign key to auth.users)
- `title` (text)
- `destination` (text)
- `start_date` (date)
- `end_date` (date)
- `created_at` (timestamp)
- `updated_at` (timestamp)

**attractions**
- `id` (uuid, primary key)
- `trip_id` (uuid, foreign key to trips)
- `name` (text)
- `description` (text, nullable)
- `location` (text, nullable)
- `lat` (numeric, nullable)
- `lng` (numeric, nullable)
- `time_slot` (text, nullable)
- `day` (integer)
- `category` (text, nullable)
- `estimated_duration` (text, nullable)
- `created_at` (timestamp)
- `updated_at` (timestamp)

**reservations**
- `id` (uuid, primary key)
- `attraction_id` (uuid, foreign key to attractions)
- `time` (time)
- `restaurant_name` (text)
- `notes` (text, nullable)
- `confirmation_number` (text, nullable)
- `created_at` (timestamp)
- `updated_at` (timestamp)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account and project
- An OpenAI API key
- A Mapbox account and access token

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd argo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` with your actual values:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`: Your Mapbox access token

4. **Set up Supabase database**

   Run the following SQL in your Supabase SQL editor to create the necessary tables:

   ```sql
   -- Create trips table
   CREATE TABLE trips (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES auth.users NOT NULL,
     title TEXT NOT NULL,
     destination TEXT NOT NULL,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create attractions table
   CREATE TABLE attractions (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     trip_id UUID REFERENCES trips ON DELETE CASCADE NOT NULL,
     name TEXT NOT NULL,
     description TEXT,
     location TEXT,
     lat NUMERIC,
     lng NUMERIC,
     time_slot TEXT,
     day INTEGER NOT NULL,
     category TEXT,
     estimated_duration TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create reservations table
   CREATE TABLE reservations (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     attraction_id UUID REFERENCES attractions ON DELETE CASCADE NOT NULL,
     time TIME NOT NULL,
     restaurant_name TEXT NOT NULL,
     notes TEXT,
     confirmation_number TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
   ALTER TABLE attractions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

   -- Create policies for trips
   CREATE POLICY "Users can view their own trips"
     ON trips FOR SELECT
     USING (auth.uid() = user_id);

   CREATE POLICY "Users can create their own trips"
     ON trips FOR INSERT
     WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can update their own trips"
     ON trips FOR UPDATE
     USING (auth.uid() = user_id);

   CREATE POLICY "Users can delete their own trips"
     ON trips FOR DELETE
     USING (auth.uid() = user_id);

   -- Create policies for attractions
   CREATE POLICY "Users can view attractions for their trips"
     ON attractions FOR SELECT
     USING (EXISTS (
       SELECT 1 FROM trips WHERE trips.id = attractions.trip_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can create attractions for their trips"
     ON attractions FOR INSERT
     WITH CHECK (EXISTS (
       SELECT 1 FROM trips WHERE trips.id = attractions.trip_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can update attractions for their trips"
     ON attractions FOR UPDATE
     USING (EXISTS (
       SELECT 1 FROM trips WHERE trips.id = attractions.trip_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can delete attractions for their trips"
     ON attractions FOR DELETE
     USING (EXISTS (
       SELECT 1 FROM trips WHERE trips.id = attractions.trip_id AND trips.user_id = auth.uid()
     ));

   -- Create policies for reservations
   CREATE POLICY "Users can view reservations for their attractions"
     ON reservations FOR SELECT
     USING (EXISTS (
       SELECT 1 FROM attractions
       JOIN trips ON trips.id = attractions.trip_id
       WHERE attractions.id = reservations.attraction_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can create reservations for their attractions"
     ON reservations FOR INSERT
     WITH CHECK (EXISTS (
       SELECT 1 FROM attractions
       JOIN trips ON trips.id = attractions.trip_id
       WHERE attractions.id = reservations.attraction_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can update reservations for their attractions"
     ON reservations FOR UPDATE
     USING (EXISTS (
       SELECT 1 FROM attractions
       JOIN trips ON trips.id = attractions.trip_id
       WHERE attractions.id = reservations.attraction_id AND trips.user_id = auth.uid()
     ));

   CREATE POLICY "Users can delete reservations for their attractions"
     ON reservations FOR DELETE
     USING (EXISTS (
       SELECT 1 FROM attractions
       JOIN trips ON trips.id = attractions.trip_id
       WHERE attractions.id = reservations.attraction_id AND trips.user_id = auth.uid()
     ));
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Development

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code quality

### Key Configuration Files

- `tailwind.config.ts` - Tailwind CSS configuration with custom colors and animations
- `next.config.ts` - Next.js configuration
- `tsconfig.json` - TypeScript compiler options
- `middleware.ts` - Auth middleware for route protection

## Architecture Decisions

### Next.js App Router
The project uses Next.js 14's App Router for improved performance, better data fetching patterns, and server components support.

### Supabase for Backend
Supabase provides authentication, database, and real-time capabilities out of the box, reducing backend complexity.

### TanStack Query for State Management
TanStack Query handles server state with built-in caching, optimistic updates, and automatic refetching.

### Component Organization
Components are organized by feature (auth, calendar, map, etc.) for better maintainability and scalability.

### Type Safety
Full TypeScript integration with database types generated from Supabase schema ensures type safety across the stack.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy!

### Other Platforms

The application can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Docker

Make sure to set all required environment variables in your deployment platform.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue on GitHub or contact the maintainers.
