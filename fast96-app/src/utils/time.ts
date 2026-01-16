// Time utilities for fast tracking

import { APP_CONFIG } from '../config';

/**
 * Calculate hours elapsed since start time
 */
export function getHoursElapsed(startTime: string | Date): number {
  const start = new Date(startTime).getTime();
  const now = Date.now();
  const diffMs = now - start;
  return diffMs / (1000 * 60 * 60);
}

/**
 * Calculate time remaining until target hours
 */
export function getTimeRemaining(startTime: string | Date, targetHours: number = APP_CONFIG.FASTING.TARGET_HOURS): {
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isComplete: boolean;
} {
  const start = new Date(startTime).getTime();
  const endTime = start + targetHours * 60 * 60 * 1000;
  const now = Date.now();
  const remainingMs = Math.max(0, endTime - now);

  const hours = Math.floor(remainingMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);

  return {
    hours,
    minutes,
    seconds,
    totalMs: remainingMs,
    isComplete: remainingMs === 0,
  };
}

/**
 * Get current day of fast (1-4)
 */
export function getCurrentDay(startTime: string | Date): number {
  const hoursElapsed = getHoursElapsed(startTime);
  const day = Math.floor(hoursElapsed / 24) + 1;
  return Math.min(Math.max(day, 1), APP_CONFIG.FASTING.DAYS_IN_FAST);
}

/**
 * Get progress as percentage (0-1)
 */
export function getProgress(startTime: string | Date, targetHours: number = APP_CONFIG.FASTING.TARGET_HOURS): number {
  const hoursElapsed = getHoursElapsed(startTime);
  return Math.min(hoursElapsed / targetHours, 1);
}

/**
 * Format time remaining as HH:MM:SS
 */
export function formatTimeRemaining(startTime: string | Date, targetHours: number = APP_CONFIG.FASTING.TARGET_HOURS): string {
  const { hours, minutes, seconds } = getTimeRemaining(startTime, targetHours);
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Format hours elapsed as readable string
 */
export function formatHoursElapsed(startTime: string | Date): string {
  const hours = Math.floor(getHoursElapsed(startTime));
  if (hours < 1) {
    return 'Just started';
  }
  if (hours === 1) {
    return '1 hour';
  }
  return `${hours} hours`;
}

/**
 * Check if a milestone has been reached
 */
export function getMilestoneReached(startTime: string | Date): number | null {
  const hoursElapsed = getHoursElapsed(startTime);
  const milestones = APP_CONFIG.FASTING.MILESTONE_HOURS;

  for (let i = milestones.length - 1; i >= 0; i--) {
    if (hoursElapsed >= milestones[i]) {
      return milestones[i];
    }
  }
  return null;
}

/**
 * Get next milestone
 */
export function getNextMilestone(startTime: string | Date): number | null {
  const hoursElapsed = getHoursElapsed(startTime);
  const milestones = APP_CONFIG.FASTING.MILESTONE_HOURS;

  for (const milestone of milestones) {
    if (hoursElapsed < milestone) {
      return milestone;
    }
  }
  return null;
}
