// Mappers to convert between database (snake_case) and app (camelCase) formats

import type {
  Profile,
  DbFast,
  DbJournalEntry,
  DbWaterLog,
  DbRefeedMeal,
  DbMessage,
  DbMessageReaction,
} from '../types/database';

import type {
  User,
  Fast,
  JournalEntry,
  WaterLog,
  RefeedMeal,
  Message,
  Reaction,
} from '../types/models';

// ============================================
// Profile <-> User
// ============================================
export function mapProfileToUser(profile: Profile): User {
  return {
    id: profile.id,
    email: profile.email,
    displayName: profile.display_name,
    completedFasts: profile.completed_fasts,
    timezone: profile.timezone,
    createdAt: profile.created_at,
  };
}

// ============================================
// DbFast <-> Fast
// ============================================
export function mapDbFastToFast(dbFast: DbFast): Fast {
  return {
    id: dbFast.id,
    userId: dbFast.user_id,
    startTime: dbFast.start_time,
    endTime: dbFast.end_time,
    targetHours: dbFast.target_hours as 96,
    motivation: dbFast.motivation ?? '',
    isPublic: dbFast.is_public,
    endNote: dbFast.end_note,
    status: dbFast.status,
    createdAt: dbFast.created_at,
  };
}

export function mapFastToDbFast(fast: Partial<Fast>): Partial<DbFast> {
  const result: Partial<DbFast> = {};

  if (fast.id !== undefined) result.id = fast.id;
  if (fast.userId !== undefined) result.user_id = fast.userId;
  if (fast.startTime !== undefined) result.start_time = fast.startTime;
  if (fast.endTime !== undefined) result.end_time = fast.endTime;
  if (fast.targetHours !== undefined) result.target_hours = fast.targetHours;
  if (fast.motivation !== undefined) result.motivation = fast.motivation;
  if (fast.isPublic !== undefined) result.is_public = fast.isPublic;
  if (fast.endNote !== undefined) result.end_note = fast.endNote;
  if (fast.status !== undefined) result.status = fast.status;

  return result;
}

// ============================================
// DbJournalEntry <-> JournalEntry
// ============================================
export function mapDbJournalEntryToJournalEntry(
  dbEntry: DbJournalEntry
): JournalEntry {
  return {
    id: dbEntry.id,
    userId: dbEntry.user_id,
    fastId: dbEntry.fast_id,
    content: dbEntry.content,
    hourOfFast: dbEntry.hour_of_fast,
    createdAt: dbEntry.created_at,
  };
}

export function mapJournalEntryToDbJournalEntry(
  entry: Partial<JournalEntry>
): Partial<DbJournalEntry> {
  const result: Partial<DbJournalEntry> = {};

  if (entry.id !== undefined) result.id = entry.id;
  if (entry.userId !== undefined) result.user_id = entry.userId;
  if (entry.fastId !== undefined) result.fast_id = entry.fastId;
  if (entry.content !== undefined) result.content = entry.content;
  if (entry.hourOfFast !== undefined) result.hour_of_fast = entry.hourOfFast;

  return result;
}

// ============================================
// DbWaterLog <-> WaterLog
// ============================================
export function mapDbWaterLogToWaterLog(dbLog: DbWaterLog): WaterLog {
  return {
    id: dbLog.id,
    userId: dbLog.user_id,
    fastId: dbLog.fast_id,
    type: dbLog.type,
    amount: dbLog.amount,
    createdAt: dbLog.created_at,
  };
}

export function mapWaterLogToDbWaterLog(
  log: Partial<WaterLog>
): Partial<DbWaterLog> {
  const result: Partial<DbWaterLog> = {};

  if (log.id !== undefined) result.id = log.id;
  if (log.userId !== undefined) result.user_id = log.userId;
  if (log.fastId !== undefined) result.fast_id = log.fastId;
  if (log.type !== undefined) result.type = log.type;
  if (log.amount !== undefined) result.amount = log.amount;

  return result;
}

// ============================================
// DbRefeedMeal <-> RefeedMeal
// ============================================
export function mapDbRefeedMealToRefeedMeal(dbMeal: DbRefeedMeal): RefeedMeal {
  return {
    id: dbMeal.id,
    userId: dbMeal.user_id,
    fastId: dbMeal.fast_id,
    foods: dbMeal.foods,
    timing: dbMeal.timing,
    notes: dbMeal.notes ?? '',
    isPublic: dbMeal.is_public,
    createdAt: dbMeal.created_at,
  };
}

export function mapRefeedMealToDbRefeedMeal(
  meal: Partial<RefeedMeal>
): Partial<DbRefeedMeal> {
  const result: Partial<DbRefeedMeal> = {};

  if (meal.id !== undefined) result.id = meal.id;
  if (meal.userId !== undefined) result.user_id = meal.userId;
  if (meal.fastId !== undefined) result.fast_id = meal.fastId;
  if (meal.foods !== undefined) result.foods = meal.foods;
  if (meal.timing !== undefined) result.timing = meal.timing;
  if (meal.notes !== undefined) result.notes = meal.notes;
  if (meal.isPublic !== undefined) result.is_public = meal.isPublic;

  return result;
}

// ============================================
// DbMessage + DbMessageReaction -> Message
// ============================================
export function mapDbMessageToMessage(
  dbMessage: DbMessage,
  dbReactions: DbMessageReaction[],
  userInfo: { displayName: string; completedFasts: number; dayOfFast: number }
): Message {
  // Aggregate reactions by emoji
  const reactionMap = new Map<string, { count: number; userIds: string[] }>();

  for (const reaction of dbReactions) {
    const existing = reactionMap.get(reaction.emoji);
    if (existing) {
      existing.count++;
      existing.userIds.push(reaction.user_id);
    } else {
      reactionMap.set(reaction.emoji, {
        count: 1,
        userIds: [reaction.user_id],
      });
    }
  }

  const reactions: Reaction[] = Array.from(reactionMap.entries()).map(
    ([emoji, data]) => ({
      emoji,
      count: data.count,
      userIds: data.userIds,
    })
  );

  return {
    id: dbMessage.id,
    userId: dbMessage.user_id,
    user: userInfo,
    content: dbMessage.content,
    createdAt: dbMessage.created_at,
    reactions,
  };
}
