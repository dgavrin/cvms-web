import { getApiErrorMessage } from './getApiErrorMessage';

export function isConflictError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    error.status === 409
  );
}

/** Matches Nest ConflictException message from attributes.update */
const ATTRIBUTE_VERSION_MISMATCH = 'Attribute version mismatch';

export function isVersionConflictError(error: unknown): boolean {
  return (
    isConflictError(error) &&
    getApiErrorMessage(error) === ATTRIBUTE_VERSION_MISMATCH
  );
}
