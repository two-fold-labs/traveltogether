import {
  TRIP_LIST_ROLE,
  TRIP_LIST_VIEW,
  type TripListRole,
  type TripListView,
} from './constants';

export type TripTimeTab = Exclude<TripListView, typeof TRIP_LIST_VIEW.ACTIVE>;

export const TRIP_TIME_TABS = [
  { value: TRIP_LIST_VIEW.UPCOMING, label: 'Upcoming' },
  { value: TRIP_LIST_VIEW.PAST, label: 'Past' },
] as const satisfies readonly { value: TripTimeTab; label: string }[];

// URL query param that holds the selected tab: /trips?tab=past
export const TRIP_TAB_PARAM = 'tab';
const DEFAULT_TRIP_TAB: TripTimeTab = TRIP_LIST_VIEW.UPCOMING;

// Falls back to the default for a missing or unknown value
export const parseTripTimeTab = (value: string | null): TripTimeTab =>
  TRIP_TIME_TABS.find((tab) => tab.value === value)?.value ?? DEFAULT_TRIP_TAB;

// Labels match the role badges on TripCard
export const TRIP_ROLE_FILTERS = [
  { value: TRIP_LIST_ROLE.ALL, label: 'All' },
  { value: TRIP_LIST_ROLE.OWNER, label: 'Owner' },
  { value: TRIP_LIST_ROLE.PARTICIPANT, label: 'Participant' },
] as const satisfies readonly { value: TripListRole; label: string }[];

// URL query param that holds the selected role: /trips?role=owner
export const TRIP_ROLE_PARAM = 'role';
const DEFAULT_TRIP_ROLE: TripListRole = TRIP_LIST_ROLE.ALL;

// Falls back to the default for a missing or unknown value
export const parseTripRole = (value: string | null): TripListRole =>
  TRIP_ROLE_FILTERS.find((filter) => filter.value === value)?.value ??
  DEFAULT_TRIP_ROLE;
