-- Create transactions table in Supabase
-- Run this SQL in your Supabase SQL Editor (Dashboard > SQL Editor > New Query)

CREATE TABLE IF NOT EXISTS transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
  fund_type VARCHAR(10) NOT NULL CHECK (fund_type IN ('main', 'reserved')),
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(100) NOT NULL,
  account VARCHAR(100) NOT NULL,
  payment_mode VARCHAR(50) NOT NULL,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_fund_type ON transactions(fund_type);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);

-- Enable Row Level Security (RLS)
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Create policies to allow users to manage their own transactions
CREATE POLICY "Users can insert their own transactions" ON transactions
  FOR INSERT
  WITH CHECK (auth.uid() = user_id OR true); -- For now, allow all inserts (you can tighten this later)

CREATE POLICY "Users can view their own transactions" ON transactions
  FOR SELECT
  USING (true); -- For now, allow all selects (you can tighten this later)

CREATE POLICY "Users can update their own transactions" ON transactions
  FOR UPDATE
  USING (true); -- For now, allow all updates (you can tighten this later)

CREATE POLICY "Users can delete their own transactions" ON transactions
  FOR DELETE
  USING (true); -- For now, allow all deletes (you can tighten this later)

-- Note: In production, you should:
-- 1. Replace the 'true' conditions with proper user_id checks
-- 2. Use Supabase Auth for better user management
-- 3. Add more restrictive RLS policies

