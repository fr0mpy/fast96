// Supabase configuration
// These values should be set in environment variables

export const SUPABASE_CONFIG = {
  url: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
  anonKey: process.env.EXPO_PUBLIC_SUPABASE_API_KEY || '',
} as const;

// Validate configuration
export function validateSupabaseConfig(): boolean {
  if (!SUPABASE_CONFIG.url) {
    console.warn('Missing EXPO_PUBLIC_SUPABASE_URL environment variable');
    return false;
  }
  if (!SUPABASE_CONFIG.anonKey) {
    console.warn('Missing EXPO_PUBLIC_SUPABASE_API_KEY environment variable');
    return false;
  }
  return true;
}
