import { type TripStatus } from './types';

// Mirrors backend/src/modules/trips/trip.schema.ts; keep both in sync
const TRIP_NAME_MIN_LENGTH = 2;
const TRIP_NAME_MAX_LENGTH = 100;

// Final statuses: the trip can no longer be joined. Mirrors FINAL_TRIP_STATUSES
// in backend/src/modules/trips/trip.constants.ts; keep both in sync.
const FINAL_TRIP_STATUSES: readonly TripStatus[] = [
  'completed',
  'cancelled',
  'expired',
];

export { FINAL_TRIP_STATUSES, TRIP_NAME_MAX_LENGTH, TRIP_NAME_MIN_LENGTH };
