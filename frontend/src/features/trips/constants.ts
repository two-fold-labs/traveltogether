import { type TripStatus } from './types';

// Mirrors backend/src/modules/trips/trip.schema.ts; keep both in sync
const TRIP_NAME_MIN_LENGTH = 2;
const TRIP_NAME_MAX_LENGTH = 100;

// Final statuses: the trip can no longer be joined. Mirrors the join check in
// backend/src/modules/trips/trip.service.ts; keep both in sync.
const ENDED_TRIP_STATUSES: readonly TripStatus[] = [
  'completed',
  'cancelled',
  'expired',
];

export { ENDED_TRIP_STATUSES, TRIP_NAME_MAX_LENGTH, TRIP_NAME_MIN_LENGTH };
