/**
 * API types
 * Type definitions for API responses and requests
 */

// Generic API response wrapper
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  totalPages: number
  totalItems: number
}

// Error response
export interface ApiError {
  code: string
  message: string
  details?: Record<string, string[]>
}
