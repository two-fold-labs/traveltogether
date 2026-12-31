import { type TripStatus } from './types';

// Mirrors backend/src/modules/trips/trip.schema.ts; keep both in sync
const TRIP_NAME_MIN_LENGTH = 2;
const TRIP_NAME_MAX_LENGTH = 100;

// Final statuses: the trip can no longer be joined. Mirrors FINAL_TRIP_STATUSES
// in backend/src/modules/trips/trip.constants.ts; keep both in sync.
const FINAL_TRIP_STATUSES = [
  'completed',
  'cancelled',
  'expired',
] as const satisfies readonly TripStatus[];

export type FinalTripStatus = (typeof FINAL_TRIP_STATUSES)[number];

// GET /trips query values. Mirror TRIP_LIST_VIEW and TRIP_LIST_ROLE in
// backend/src/modules/trips/trip.constants.ts; keep both in sync.
export const TRIP_LIST_VIEW = {
  UPCOMING: 'upcoming',
  PAST: 'past',
  ACTIVE: 'active',
} as const;

export type TripListView = (typeof TRIP_LIST_VIEW)[keyof typeof TRIP_LIST_VIEW];

export const TRIP_LIST_ROLE = {
  ALL: 'all',
  OWNER: 'owner',
  PARTICIPANT: 'participant',
} as const;

export type TripListRole = (typeof TRIP_LIST_ROLE)[keyof typeof TRIP_LIST_ROLE];

export { FINAL_TRIP_STATUSES, TRIP_NAME_MAX_LENGTH, TRIP_NAME_MIN_LENGTH };
