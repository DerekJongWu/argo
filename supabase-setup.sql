-- Supabase Database Setup Script
-- Run this script in your Supabase SQL editor to set up the database schema

-- Create trips table
CREATE TABLE IF NOT EXISTS trips (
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
CREATE TABLE IF NOT EXISTS attractions (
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
CREATE TABLE IF NOT EXISTS reservations (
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

-- Drop existing policies if they exist (for re-running the script)
DROP POLICY IF EXISTS "Users can view their own trips" ON trips;
DROP POLICY IF EXISTS "Users can create their own trips" ON trips;
DROP POLICY IF EXISTS "Users can update their own trips" ON trips;
DROP POLICY IF EXISTS "Users can delete their own trips" ON trips;
DROP POLICY IF EXISTS "Users can view attractions for their trips" ON attractions;
DROP POLICY IF EXISTS "Users can create attractions for their trips" ON attractions;
DROP POLICY IF EXISTS "Users can update attractions for their trips" ON attractions;
DROP POLICY IF EXISTS "Users can delete attractions for their trips" ON attractions;
DROP POLICY IF EXISTS "Users can view reservations for their attractions" ON reservations;
DROP POLICY IF EXISTS "Users can create reservations for their attractions" ON reservations;
DROP POLICY IF EXISTS "Users can update reservations for their attractions" ON reservations;
DROP POLICY IF EXISTS "Users can delete reservations for their attractions" ON reservations;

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

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_trips_user_id ON trips(user_id);
CREATE INDEX IF NOT EXISTS idx_attractions_trip_id ON attractions(trip_id);
CREATE INDEX IF NOT EXISTS idx_reservations_attraction_id ON reservations(attraction_id);
