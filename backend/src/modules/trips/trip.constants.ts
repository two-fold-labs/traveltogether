export const TRIP_STATUS = {
  CREATED: 'created',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
} as const;

export type TripStatus = (typeof TRIP_STATUS)[keyof typeof TRIP_STATUS];

// The trip list query matches these values as SQL literals; keep them in sync.
export const TRIP_LIST_VIEW = {
  UPCOMING: 'upcoming',
  PAST: 'past',
  ACTIVE: 'active',
} as const;

export type TripListView = (typeof TRIP_LIST_VIEW)[keyof typeof TRIP_LIST_VIEW];

// `role` filters on trip_participants.is_owner. Owners also have a participant row,
// so PARTICIPANT means "joined, not owned" (is_owner = false); use ALL for every trip the user is on.
export const TRIP_LIST_ROLE = {
  ALL: 'all',
  OWNER: 'owner',
  PARTICIPANT: 'participant',
} as const;

export type TripListRole = (typeof TRIP_LIST_ROLE)[keyof typeof TRIP_LIST_ROLE];

export const FINAL_TRIP_STATUSES: readonly TripStatus[] = [
  TRIP_STATUS.COMPLETED,
  TRIP_STATUS.CANCELLED,
  TRIP_STATUS.EXPIRED,
];

export const TRIP_ID_PREFIX = 'TT-';
export const TRIP_ID_SUFFIX_LENGTH = 8;
// Excludes look-alike characters: I, L, O, 0, 1.
export const TRIP_ID_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const TRIP_ID_PATTERN = new RegExp(
  `^${TRIP_ID_PREFIX}[${TRIP_ID_ALPHABET}]{${String(TRIP_ID_SUFFIX_LENGTH)}}$`,
);
export const TRIP_ID_MAX_ATTEMPTS = 5;
// TODO(TT-15): Replace this hardcoded cap with cursor pagination on GET /trips.
export const TRIP_LIST_LIMIT = 50;
