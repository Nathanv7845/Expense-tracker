-- Create users table in Supabase
-- Run this SQL in your Supabase SQL Editor (Dashboard > SQL Editor > New Query)

CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create an index on username for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

-- Enable Row Level Security (RLS) - Optional but recommended
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow authenticated users to read their own data
-- For now, we'll allow anyone to insert (for signup) and read (for login)
-- In production, you should restrict this further
CREATE POLICY "Allow public signup" ON users
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public login check" ON users
  FOR SELECT
  USING (true);

-- Note: In production, you should:
-- 1. Use Supabase Auth instead of storing passwords
-- 2. Hash passwords on the server side
-- 3. Use bcrypt or similar for password hashing
-- 4. Add more restrictive RLS policies

