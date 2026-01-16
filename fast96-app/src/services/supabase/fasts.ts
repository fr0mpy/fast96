// Fasts service - CRUD operations for fasting sessions
// Handles all database operations for the fasts table

import { supabase } from './client';
import type {
  DbFast,
  DbFastInsert,
  DbFastUpdate,
} from '../../types/database';
import type { Fast, PublicFast } from '../../types/models';
import { mapDbFastToFast } from '../../utils/mappers';
import { APP_CONFIG } from '../../config/app';

// ============================================
// CREATE OPERATIONS
// ============================================

/**
 * Start a new fast for the current user
 */
export async function createFast(params: {
  userId: string;
  motivation?: string;
  isPublic?: boolean;
}): Promise<Fast> {
  const { userId, motivation = '', isPublic = false } = params;

  const insertData: DbFastInsert = {
    user_id: userId,
    start_time: new Date().toISOString(),
    target_hours: APP_CONFIG.FASTING.TARGET_HOURS,
    motivation,
    is_public: isPublic,
    status: 'active',
  };

  const { data, error } = await supabase
    .from('fasts')
    .insert(insertData)
    .select()
    .single();

  if (error) {
    console.error('Error creating fast:', error);
    throw new Error(error.message);
  }

  return mapDbFastToFast(data as DbFast);
}

// ============================================
// READ OPERATIONS
// ============================================

/**
 * Get the current active fast for a user (if any)
 */
export async function getActiveFast(userId: string): Promise<Fast | null> {
  const { data, error } = await supabase
    .from('fasts')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .order('start_time', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    // No active fast is not an error
    if (error.code === 'PGRST116') {
      return null;
    }
    console.error('Error fetching active fast:', error);
    throw new Error(error.message);
  }

  return data ? mapDbFastToFast(data as DbFast) : null;
}

/**
 * Get a specific fast by ID
 */
export async function getFastById(fastId: string): Promise<Fast | null> {
  const { data, error } = await supabase
    .from('fasts')
    .select('*')
    .eq('id', fastId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null;
    }
    console.error('Error fetching fast:', error);
    throw new Error(error.message);
  }

  return data ? mapDbFastToFast(data as DbFast) : null;
}

/**
 * Get fast history for a user
 */
export async function getFastHistory(
  userId: string,
  limit: number = APP_CONFIG.FASTING.MAX_HISTORY_ITEMS
): Promise<Fast[]> {
  const { data, error } = await supabase
    .from('fasts')
    .select('*')
    .eq('user_id', userId)
    .neq('status', 'active')
    .order('start_time', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching fast history:', error);
    throw new Error(error.message);
  }

  return (data || []).map((fast) => mapDbFastToFast(fast as DbFast));
}

/**
 * Get all fasts for a user (including active)
 */
export async function getAllFasts(userId: string): Promise<Fast[]> {
  const { data, error } = await supabase
    .from('fasts')
    .select('*')
    .eq('user_id', userId)
    .order('start_time', { ascending: false });

  if (error) {
    console.error('Error fetching all fasts:', error);
    throw new Error(error.message);
  }

  return (data || []).map((fast) => mapDbFastToFast(fast as DbFast));
}

/**
 * Get public fasts for the community feed
 */
export async function getPublicFasts(limit: number = 20): Promise<PublicFast[]> {
  const { data, error } = await supabase
    .from('fasts')
    .select(`
      id,
      start_time,
      motivation,
      status,
      profiles!inner (
        display_name,
        completed_fasts
      )
    `)
    .eq('is_public', true)
    .eq('status', 'active')
    .order('start_time', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching public fasts:', error);
    throw new Error(error.message);
  }

  return (data || []).map((item) => {
    const fast = item as {
      id: string;
      start_time: string;
      motivation: string | null;
      status: string;
      profiles: { display_name: string; completed_fasts: number }[];
    };
    const profile = fast.profiles[0];
    const startTime = new Date(fast.start_time);
    const now = new Date();
    const hoursElapsed = (now.getTime() - startTime.getTime()) / (1000 * 60 * 60);
    const dayOfFast = Math.min(Math.ceil(hoursElapsed / 24), 4);

    return {
      id: fast.id,
      user: {
        displayName: profile?.display_name || 'Anonymous',
        completedFasts: profile?.completed_fasts || 0,
      },
      startTime: fast.start_time,
      dayOfFast: dayOfFast || 1,
      motivation: fast.motivation || '',
    };
  });
}

// ============================================
// UPDATE OPERATIONS
// ============================================

/**
 * Update a fast (general purpose)
 */
export async function updateFast(
  fastId: string,
  updates: DbFastUpdate
): Promise<Fast> {
  const { data, error } = await supabase
    .from('fasts')
    .update(updates)
    .eq('id', fastId)
    .select()
    .single();

  if (error) {
    console.error('Error updating fast:', error);
    throw new Error(error.message);
  }

  return mapDbFastToFast(data as DbFast);
}

/**
 * Break a fast early (before 96 hours)
 */
export async function breakFast(
  fastId: string,
  endNote?: string
): Promise<Fast> {
  const updates: DbFastUpdate = {
    status: 'broken',
    end_time: new Date().toISOString(),
    end_note: endNote || null,
  };

  return updateFast(fastId, updates);
}

/**
 * Complete a fast successfully (after 96 hours)
 */
export async function completeFast(
  fastId: string,
  endNote?: string
): Promise<Fast> {
  const updates: DbFastUpdate = {
    status: 'completed',
    end_time: new Date().toISOString(),
    end_note: endNote || null,
  };

  const updatedFast = await updateFast(fastId, updates);

  // Increment user's completed fasts count
  const { error: profileError } = await supabase.rpc('increment_completed_fasts', {
    user_id: updatedFast.userId,
  });

  if (profileError) {
    console.error('Error incrementing completed fasts:', profileError);
    // Don't throw - the fast was still completed successfully
  }

  return updatedFast;
}

/**
 * Toggle public visibility of a fast
 */
export async function toggleFastVisibility(
  fastId: string,
  isPublic: boolean
): Promise<Fast> {
  return updateFast(fastId, { is_public: isPublic });
}

// ============================================
// DELETE OPERATIONS
// ============================================

/**
 * Delete a fast (use with caution)
 */
export async function deleteFast(fastId: string): Promise<void> {
  const { error } = await supabase
    .from('fasts')
    .delete()
    .eq('id', fastId);

  if (error) {
    console.error('Error deleting fast:', error);
    throw new Error(error.message);
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Check if user has an active fast
 */
export async function hasActiveFast(userId: string): Promise<boolean> {
  const activeFast = await getActiveFast(userId);
  return activeFast !== null;
}

/**
 * Get count of completed fasts for a user
 */
export async function getCompletedFastsCount(userId: string): Promise<number> {
  const { count, error } = await supabase
    .from('fasts')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'completed');

  if (error) {
    console.error('Error counting completed fasts:', error);
    throw new Error(error.message);
  }

  return count || 0;
}
