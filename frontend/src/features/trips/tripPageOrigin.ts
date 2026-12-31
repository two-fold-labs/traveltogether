import { ROUTES } from '@/lib/routes';

import { type TripListRole } from './constants';
import {
  parseTripRole,
  parseTripTimeTab,
  TRIP_ROLE_PARAM,
  TRIP_TAB_PARAM,
  type TripTimeTab,
} from './myTripsFilters';

const HOME_ORIGIN = 'home';

// Router state for links to the trip page: whether it was opened from Home, or
// from My Trips with a tab and role filter. Kept out of the URL so a shared
// link doesn't carry the sender's origin.
type TripPageState =
  { from: typeof HOME_ORIGIN } | { from: TripTimeTab; role: TripListRole };

const HOME_BACK_LINK = { label: 'Home', to: ROUTES.HOME };

// Used when the page was opened directly, e.g. from a shared link
const DEFAULT_BACK_LINK = { label: 'My Trips', to: ROUTES.TRIPS };

const getStringField = (state: object, key: string) => {
  const value: unknown = Reflect.get(state, key);

  return typeof value === 'string' ? value : null;
};

// Router state survives reloads and app updates, so it is read as unknown
const getTripBackLink = (state: unknown) => {
  if (typeof state !== 'object' || state === null) {
    return DEFAULT_BACK_LINK;
  }

  const from = getStringField(state, 'from');

  if (from === null) {
    return DEFAULT_BACK_LINK;
  }

  if (from === HOME_ORIGIN) {
    return HOME_BACK_LINK;
  }

  const params = new URLSearchParams({
    [TRIP_TAB_PARAM]: parseTripTimeTab(from),
    [TRIP_ROLE_PARAM]: parseTripRole(getStringField(state, 'role')),
  });

  return { label: 'My Trips', to: `${ROUTES.TRIPS}?${params.toString()}` };
};

export { getTripBackLink, HOME_ORIGIN, type TripPageState };
