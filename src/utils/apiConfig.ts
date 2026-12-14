import type { ApiClientConfig } from '@/types';

/**
 * Reads the backend URL from the environment.
 * No backend exists yet, so this is only used to show the connection status.
 */
export function getApiClientConfig(): ApiClientConfig {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';

  return {
    baseUrl: configuredUrl,
    timeoutMs: 15000,
    isConfigured: configuredUrl.length > 0,
  };
}
