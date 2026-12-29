import { ROUTES } from '@/lib/routes';

import { TRIP_LIST_VIEW } from './constants';
import { TRIP_TAB_PARAM, type TripTimeTab } from './myTripsFilters';

// Where the user opened the trip page from: Home, or a tab of My Trips
type TripPageOrigin = 'home' | TripTimeTab;

// Router state for links to the trip page. Kept out of the URL so a shared
// link doesn't carry the sender's origin.
interface TripPageState {
  from: TripPageOrigin;
}

const myTripsTabPath = (tab: TripTimeTab) =>
  `${ROUTES.TRIPS}?${TRIP_TAB_PARAM}=${tab}`;

const BACK_LINKS: Record<TripPageOrigin, { label: string; to: string }> = {
  home: { label: 'Home', to: ROUTES.HOME },
  upcoming: {
    label: 'My Trips',
    to: myTripsTabPath(TRIP_LIST_VIEW.UPCOMING),
  },
  past: { label: 'My Trips', to: myTripsTabPath(TRIP_LIST_VIEW.PAST) },
};

// Used when the page was opened directly, e.g. from a shared link
const DEFAULT_BACK_LINK = { label: 'My Trips', to: ROUTES.TRIPS };

const isTripPageState = (state: unknown): state is TripPageState =>
  typeof state === 'object' &&
  state !== null &&
  'from' in state &&
  typeof state.from === 'string' &&
  Object.hasOwn(BACK_LINKS, state.from);

const getTripBackLink = (state: unknown) =>
  isTripPageState(state) ? BACK_LINKS[state.from] : DEFAULT_BACK_LINK;

export { getTripBackLink, type TripPageState };
