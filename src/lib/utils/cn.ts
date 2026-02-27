/**
 * Utility for combining class names
 * Simple implementation without external dependencies
 */

type ClassValue = string | number | boolean | undefined | null | ClassValue[]

/**
 * Combines class names, filtering out falsy values
 *
 * @example
 * ```ts
 * cn('base', condition && 'conditional', 'always')
 * // Returns: 'base conditional always' or 'base always'
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs
    .flat()
    .filter((x): x is string => typeof x === 'string' && x.length > 0)
    .join(' ')
}
