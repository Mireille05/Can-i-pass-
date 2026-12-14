/**
 * Types for the planned Spring Boot API. No API is called yet.
 */

export interface ApiClientConfig {
  baseUrl: string;
  timeoutMs: number;
  isConfigured: boolean;
}

export interface ApiErrorEnvelope {
  status: number;
  code: string;
  message: string;
  timestampIso: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
}
