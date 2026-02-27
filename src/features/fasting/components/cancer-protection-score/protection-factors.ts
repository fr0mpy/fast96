/**
 * Protection factor calculation logic
 * Defines cancer protection factors and their calculation methods
 */

import { INSULIN_CURVE } from '../../constants/fasting.constants'
import { interpolateCurve } from '../../hooks/useMetabolicState'
import type { ProtectionFactor } from './cancer-protection-score.types'

/**
 * Protection factor configuration with calculation functions
 *
 * Each factor represents a biological mechanism that contributes
 * to cancer protection during fasting:
 *
 * - IGF-1 Suppression: Lower insulin-like growth factor reduces cell proliferation
 * - Autophagy: Cellular cleanup removes damaged/precancerous cells
 * - Oxidative Stress Reduction: Lower metabolic activity reduces DNA damage
 * - Cellular Cleanup: Enhanced immune surveillance and senescent cell removal
 */
export const PROTECTION_FACTORS = [
  {
    id: 'igf1',
    labelKey: 'fasting.protection.igf1',
    weight: 0.35,
    color: '#EF4444', // Red
    /**
     * IGF-1 suppression correlates inversely with insulin levels
     * Lower insulin = lower IGF-1 = higher protection
     */
    calculate: (hours: number): number => {
      const insulinLevel = interpolateCurve(INSULIN_CURVE, hours)
      return 1 - insulinLevel
    },
  },
  {
    id: 'autophagy',
    labelKey: 'fasting.protection.autophagy',
    weight: 0.30,
    color: '#8B5CF6', // Purple
    /**
     * Autophagy ramps up progressively:
     * - 0-24h: Initial activation (30%)
     * - 24-48h: Significant increase (30-70%)
     * - 48h+: Maximum autophagy (70-100%)
     */
    calculate: (hours: number): number => {
      if (hours < 24) return (hours / 24) * 0.3
      if (hours < 48) return 0.3 + ((hours - 24) / 24) * 0.4
      return 0.7 + (Math.min(hours - 48, 48) / 48) * 0.3
    },
  },
  {
    id: 'oxidativeStress',
    labelKey: 'fasting.protection.oxidativeStress',
    weight: 0.20,
    color: '#F59E0B', // Amber
    /**
     * Oxidative stress reduction occurs as metabolic rate normalizes
     * Reaches ~80% protection by 36 hours
     */
    calculate: (hours: number): number => {
      return Math.min(hours / 36, 1) * 0.8
    },
  },
  {
    id: 'cellularCleanup',
    labelKey: 'fasting.protection.cellularCleanup',
    weight: 0.15,
    color: '#22C55E', // Green
    /**
     * Enhanced cellular cleanup begins after 18 hours
     * Includes immune cell regeneration and senescent cell removal
     */
    calculate: (hours: number): number => {
      if (hours < 18) return 0
      return Math.min((hours - 18) / 54, 1)
    },
  },
] as const

/**
 * Calculates all protection factors for a given fasting duration
 *
 * @param hours - Elapsed fasting hours
 * @returns Array of ProtectionFactor objects with calculated values
 */
export function calculateProtectionFactors(hours: number): ProtectionFactor[] {
  return PROTECTION_FACTORS.map((factor) => ({
    id: factor.id,
    labelKey: factor.labelKey,
    value: factor.calculate(hours),
    weight: factor.weight,
    color: factor.color,
  }))
}

/**
 * Calculates the overall cancer protection score
 *
 * The score is a weighted average of all protection factors,
 * normalized to 0-1 range.
 *
 * @param hours - Elapsed fasting hours
 * @returns Overall protection score (0-1)
 */
export function calculateOverallScore(hours: number): number {
  return PROTECTION_FACTORS.reduce((score, factor) => {
    return score + factor.calculate(hours) * factor.weight
  }, 0)
}
