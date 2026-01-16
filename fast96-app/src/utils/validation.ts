// Form validation utilities

import { MESSAGES } from '../constants';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate email format
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    return { isValid: false, error: MESSAGES.errors.requiredField };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: MESSAGES.errors.invalidEmail };
  }

  return { isValid: true };
}

/**
 * Validate password (minimum 6 characters)
 */
export function validatePassword(password: string): ValidationResult {
  if (!password || password.trim() === '') {
    return { isValid: false, error: MESSAGES.errors.requiredField };
  }

  if (password.length < 6) {
    return { isValid: false, error: MESSAGES.errors.passwordTooShort };
  }

  return { isValid: true };
}

/**
 * Validate required field
 */
export function validateRequired(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, error: MESSAGES.errors.requiredField };
  }

  return { isValid: true };
}

/**
 * Validate display name
 */
export function validateDisplayName(name: string): ValidationResult {
  const result = validateRequired(name);
  if (!result.isValid) {
    return result;
  }

  if (name.trim().length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }

  if (name.trim().length > 30) {
    return { isValid: false, error: 'Name must be 30 characters or less' };
  }

  return { isValid: true };
}
