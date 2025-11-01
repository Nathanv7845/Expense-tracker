# Supabase Setup Instructions

## Step 1: Create the Users Table

Yes, you need to create a table in Supabase! Follow these steps:

1. Go to your Supabase Dashboard: https://qodsxbzmayhmovzmohug.supabase.co
2. Navigate to **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy and paste the SQL from `supabase-setup.sql` file
5. Click **Run** to execute the query

This will create:
- A `users` table with columns: `id`, `username`, `password_hash`, `created_at`, `updated_at`
- An index on `username` for faster lookups
- Row Level Security (RLS) policies for public access (for demo purposes)

## Step 2: Install Dependencies

In your project directory, run:

```bash
npm install
```

This will install:
- `@supabase/supabase-js` - Supabase client library
- `crypto-js` - For password hashing

## Step 3: Verify Configuration

The Supabase configuration is already set up in `src/config/supabase.js` with your:
- Project URL: `https://qodsxbzmayhmovzmohug.supabase.co`
- API Key (anon key): Already configured

## Step 4: Test the Application

1. Run the development server:
   ```bash
   npm run dev
   ```

2. Try signing up with a new account
3. Try logging in with the credentials you just created

## Important Notes

⚠️ **Security Considerations:**
- Passwords are hashed using SHA-256 before storage
- In production, consider using Supabase Auth instead of custom authentication
- For production apps, use bcrypt or similar for password hashing
- Row Level Security policies should be more restrictive in production

⚠️ **Current Setup:**
- This is a demo implementation for learning purposes
- Passwords are hashed client-side (not ideal for production)
- RLS policies allow public read/write (should be restricted in production)

## Table Structure

The `users` table has the following structure:

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key (auto-generated) |
| username | VARCHAR(255) | Unique username |
| password_hash | TEXT | Hashed password |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |

