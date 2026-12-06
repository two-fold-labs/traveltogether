import type { TripListRole, TripListView } from './constants';

export type TripTimeTab = Exclude<TripListView, 'active'>;

export const TRIP_TIME_TABS = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
] as const satisfies readonly { value: TripTimeTab; label: string }[];

// URL query param that holds the selected tab: /trips?tab=past
export const TRIP_TAB_PARAM = 'tab';
const DEFAULT_TRIP_TAB: TripTimeTab = 'upcoming';

// Falls back to the default for a missing or unknown value
export const parseTripTimeTab = (value: string | null): TripTimeTab =>
  TRIP_TIME_TABS.find((tab) => tab.value === value)?.value ?? DEFAULT_TRIP_TAB;

// Labels match the role badges on TripCard
export const TRIP_ROLE_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'owner', label: 'Owner' },
  { value: 'participant', label: 'Participant' },
] as const satisfies readonly { value: TripListRole; label: string }[];
