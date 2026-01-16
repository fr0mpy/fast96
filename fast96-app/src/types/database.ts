// Database types - matches Supabase schema exactly (snake_case)
// Use these for direct database operations
// Use models.ts types for application logic (camelCase)

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          display_name: string;
          completed_fasts: number;
          timezone: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name: string;
          completed_fasts?: number;
          timezone?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          display_name?: string;
          completed_fasts?: number;
          timezone?: string;
          updated_at?: string;
        };
      };
      fasts: {
        Row: {
          id: string;
          user_id: string;
          start_time: string;
          end_time: string | null;
          target_hours: number;
          motivation: string | null;
          is_public: boolean;
          end_note: string | null;
          status: 'active' | 'completed' | 'broken';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          start_time: string;
          end_time?: string | null;
          target_hours?: number;
          motivation?: string | null;
          is_public?: boolean;
          end_note?: string | null;
          status?: 'active' | 'completed' | 'broken';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          start_time?: string;
          end_time?: string | null;
          target_hours?: number;
          motivation?: string | null;
          is_public?: boolean;
          end_note?: string | null;
          status?: 'active' | 'completed' | 'broken';
          updated_at?: string;
        };
      };
      journal_entries: {
        Row: {
          id: string;
          user_id: string;
          fast_id: string;
          content: string;
          hour_of_fast: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          fast_id: string;
          content: string;
          hour_of_fast: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          content?: string;
          hour_of_fast?: number;
          updated_at?: string;
        };
      };
      water_logs: {
        Row: {
          id: string;
          user_id: string;
          fast_id: string;
          type: 'water' | 'electrolyte';
          amount: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          fast_id: string;
          type: 'water' | 'electrolyte';
          amount: number;
          created_at?: string;
        };
        Update: {
          type?: 'water' | 'electrolyte';
          amount?: number;
        };
      };
      refeed_meals: {
        Row: {
          id: string;
          user_id: string;
          fast_id: string;
          foods: string[];
          timing: string;
          notes: string | null;
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          fast_id: string;
          foods: string[];
          timing: string;
          notes?: string | null;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          foods?: string[];
          timing?: string;
          notes?: string | null;
          is_public?: boolean;
          updated_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          content?: string;
          updated_at?: string;
        };
      };
      message_reactions: {
        Row: {
          id: string;
          message_id: string;
          user_id: string;
          emoji: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          message_id: string;
          user_id: string;
          emoji: string;
          created_at?: string;
        };
        Update: {
          emoji?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      fast_status: 'active' | 'completed' | 'broken';
      water_type: 'water' | 'electrolyte';
    };
  };
}

// Convenience type aliases
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type DbFast = Database['public']['Tables']['fasts']['Row'];
export type DbFastInsert = Database['public']['Tables']['fasts']['Insert'];
export type DbFastUpdate = Database['public']['Tables']['fasts']['Update'];

export type DbJournalEntry = Database['public']['Tables']['journal_entries']['Row'];
export type DbJournalEntryInsert = Database['public']['Tables']['journal_entries']['Insert'];
export type DbJournalEntryUpdate = Database['public']['Tables']['journal_entries']['Update'];

export type DbWaterLog = Database['public']['Tables']['water_logs']['Row'];
export type DbWaterLogInsert = Database['public']['Tables']['water_logs']['Insert'];

export type DbRefeedMeal = Database['public']['Tables']['refeed_meals']['Row'];
export type DbRefeedMealInsert = Database['public']['Tables']['refeed_meals']['Insert'];
export type DbRefeedMealUpdate = Database['public']['Tables']['refeed_meals']['Update'];

export type DbMessage = Database['public']['Tables']['messages']['Row'];
export type DbMessageInsert = Database['public']['Tables']['messages']['Insert'];
export type DbMessageUpdate = Database['public']['Tables']['messages']['Update'];

export type DbMessageReaction = Database['public']['Tables']['message_reactions']['Row'];
export type DbMessageReactionInsert = Database['public']['Tables']['message_reactions']['Insert'];
