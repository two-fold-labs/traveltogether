import { type ApiError } from '@/lib/apiError';

// 404: no such trip, or the user isn't on it. 422: not a valid trip code.
const NOT_FOUND_STATUSES: readonly number[] = [404, 422];

const isTripNotFoundError = (error: ApiError | null) =>
  error !== null && NOT_FOUND_STATUSES.includes(error.status);

export { isTripNotFoundError };
