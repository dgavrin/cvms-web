import type { HealthResponse } from '@shared/api';

export function isHealthResponse(value: unknown): value is HealthResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    'details' in value
  );
}
