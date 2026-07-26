export function getApiErrorMessage(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('data' in error)) {
    return undefined;
  }

  const data = error.data;
  if (typeof data !== 'object' || data === null || !('message' in data)) {
    return undefined;
  }

  return typeof data.message === 'string' ? data.message : undefined;
}
