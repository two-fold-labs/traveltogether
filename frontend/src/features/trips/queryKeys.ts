import { type TripListRole, type TripListView } from './constants';

// The API ignores case and outer spaces in a trip ID, so links with tt-… and
// TT-… must share one cache entry
const toTripIdKey = (tripId: string) => tripId.trim().toUpperCase();

const tripKeys = {
  all: () => ['trips'] as const,
  list: () => [...tripKeys.all(), 'list'] as const,
  filteredList: (view?: TripListView, role?: TripListRole) =>
    [...tripKeys.list(), { view, role }] as const,
  detail: (tripId: string) =>
    [...tripKeys.all(), 'detail', toTripIdKey(tripId)] as const,
  invite: (tripId: string) =>
    [...tripKeys.all(), 'invite', toTripIdKey(tripId)] as const,
  searchPlaces: (searchText: string, lat: string, lng: string) =>
    [...tripKeys.all(), 'places', 'search', searchText, lat, lng] as const,
};

export { tripKeys };
