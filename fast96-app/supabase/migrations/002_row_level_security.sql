-- Fast96 Row Level Security Policies
-- Migration: 002_row_level_security
-- Description: Enables RLS and creates security policies for all tables
-- Date: 2026-01-16

-- ============================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE fasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE refeed_meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE message_reactions ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES POLICIES
-- ============================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can view other profiles (for community features - limited fields handled in app)
CREATE POLICY "Users can view other profiles"
  ON profiles FOR SELECT
  USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Profile insertion handled by trigger (SECURITY DEFINER)
-- No direct insert policy needed

-- ============================================
-- FASTS POLICIES
-- ============================================

-- Users can view their own fasts
CREATE POLICY "Users can view own fasts"
  ON fasts FOR SELECT
  USING (auth.uid() = user_id);

-- Users can view public fasts from others (for community feed)
CREATE POLICY "Users can view public fasts"
  ON fasts FOR SELECT
  USING (is_public = true);

-- Users can insert their own fasts
CREATE POLICY "Users can insert own fasts"
  ON fasts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own fasts
CREATE POLICY "Users can update own fasts"
  ON fasts FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own fasts
CREATE POLICY "Users can delete own fasts"
  ON fasts FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- JOURNAL_ENTRIES POLICIES
-- ============================================

-- Users can only view their own journal entries (private)
CREATE POLICY "Users can view own journal entries"
  ON journal_entries FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own journal entries
CREATE POLICY "Users can insert own journal entries"
  ON journal_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own journal entries
CREATE POLICY "Users can update own journal entries"
  ON journal_entries FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own journal entries
CREATE POLICY "Users can delete own journal entries"
  ON journal_entries FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- WATER_LOGS POLICIES
-- ============================================

-- Users can only view their own water logs (private)
CREATE POLICY "Users can view own water logs"
  ON water_logs FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own water logs
CREATE POLICY "Users can insert own water logs"
  ON water_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own water logs
CREATE POLICY "Users can delete own water logs"
  ON water_logs FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- REFEED_MEALS POLICIES
-- ============================================

-- Users can view their own refeed meals
CREATE POLICY "Users can view own refeed meals"
  ON refeed_meals FOR SELECT
  USING (auth.uid() = user_id);

-- Users can view public refeed meals (for inspiration)
CREATE POLICY "Users can view public refeed meals"
  ON refeed_meals FOR SELECT
  USING (is_public = true);

-- Users can insert their own refeed meals
CREATE POLICY "Users can insert own refeed meals"
  ON refeed_meals FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own refeed meals
CREATE POLICY "Users can update own refeed meals"
  ON refeed_meals FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own refeed meals
CREATE POLICY "Users can delete own refeed meals"
  ON refeed_meals FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- MESSAGES POLICIES
-- ============================================

-- All authenticated users can view messages (public chat)
CREATE POLICY "Authenticated users can view messages"
  ON messages FOR SELECT
  USING (auth.role() = 'authenticated');

-- Authenticated users can insert messages
CREATE POLICY "Authenticated users can insert messages"
  ON messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own messages (edit)
CREATE POLICY "Users can update own messages"
  ON messages FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own messages
CREATE POLICY "Users can delete own messages"
  ON messages FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- MESSAGE_REACTIONS POLICIES
-- ============================================

-- All authenticated users can view reactions
CREATE POLICY "Authenticated users can view reactions"
  ON message_reactions FOR SELECT
  USING (auth.role() = 'authenticated');

-- Authenticated users can add reactions
CREATE POLICY "Authenticated users can add reactions"
  ON message_reactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can remove their own reactions
CREATE POLICY "Users can remove own reactions"
  ON message_reactions FOR DELETE
  USING (auth.uid() = user_id);
