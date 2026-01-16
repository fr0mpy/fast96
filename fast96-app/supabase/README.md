# Supabase Database Setup

This directory contains the database migrations for Fast96.

## Prerequisites

1. A Supabase project (create one at [supabase.com](https://supabase.com))
2. Your Supabase project URL and anon key

## Setup Instructions

### Option 1: Using Supabase Dashboard (Recommended for first setup)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run the migrations in order:
   - First: `migrations/001_initial_schema.sql`
   - Then: `migrations/002_row_level_security.sql`

### Option 2: Using Supabase CLI

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project (get project ref from dashboard URL)
supabase link --project-ref YOUR_PROJECT_REF

# Run migrations
supabase db push
```

## Environment Variables

After setting up the database, update your `.env` file:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_API_KEY=your-anon-key-here
```

You can find these values in your Supabase dashboard under **Settings > API**.

## Database Schema

### Tables

| Table | Description |
|-------|-------------|
| `profiles` | User profiles (extends auth.users) |
| `fasts` | Fasting sessions |
| `journal_entries` | Personal notes during fasts |
| `water_logs` | Water/electrolyte intake tracking |
| `refeed_meals` | Planned refeed meals |
| `messages` | Community chat messages |
| `message_reactions` | Reactions on messages |

### Row Level Security (RLS)

All tables have RLS enabled with the following policies:

- **profiles**: Users can view all profiles, update only their own
- **fasts**: Users can CRUD their own fasts, view public fasts from others
- **journal_entries**: Private - users can only access their own
- **water_logs**: Private - users can only access their own
- **refeed_meals**: Users can CRUD their own, view public meals
- **messages**: All authenticated users can read, users can CRUD their own
- **message_reactions**: All authenticated users can read, add/remove their own

### Automatic Features

1. **Profile Creation**: When a user signs up via Supabase Auth, a profile is automatically created via trigger
2. **Updated At**: All tables with `updated_at` columns auto-update on modification
3. **UUID Generation**: All `id` columns auto-generate UUIDs

## Migrations

| File | Description |
|------|-------------|
| `001_initial_schema.sql` | Creates all tables, indexes, and triggers |
| `002_row_level_security.sql` | Enables RLS and creates security policies |

## Troubleshooting

### "permission denied" errors
- Ensure RLS policies are correctly applied
- Check that the user is authenticated
- Verify the anon key is correct in your `.env`

### Profile not created on signup
- Check that the `handle_new_user` trigger exists
- Verify the trigger is attached to `auth.users`

### Realtime not working
- Enable realtime for the `messages` table in Supabase dashboard
- Go to Database > Replication > Enable for `messages` table

## Next Steps

After database setup:
1. Implement authentication (sign up, sign in)
2. Create service functions for CRUD operations
3. Connect stores to Supabase
