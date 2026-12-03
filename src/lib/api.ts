const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

/**
 * Builds a full API URL. Uses `VITE_API_URL` in production (e.g. Render backend)
 * and falls back to relative `/api/...` paths in local development.
 */
export function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}
