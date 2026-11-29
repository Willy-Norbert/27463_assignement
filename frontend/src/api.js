const configuredApiUrl = import.meta.env.VITE_OFFICES_API

export const OFFICES_API =
  (configuredApiUrl || 'http://localhost:1014/api/offices').replace(/\/$/, '')
