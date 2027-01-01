import { type TripListRole, type TripListView } from './constants';

const tripKeys = {
  all: () => ['trips'] as const,
  list: () => [...tripKeys.all(), 'list'] as const,
  filteredList: (view?: TripListView, role?: TripListRole) =>
    [...tripKeys.list(), { view, role }] as const,
  // The API ignores case and outer spaces in a trip ID, so /trips/tt-… and
  // /trips/TT-… must share one cache entry
  detail: (tripId: string) =>
    [...tripKeys.all(), 'detail', tripId.trim().toUpperCase()] as const,
  invite: (tripId: string) => [...tripKeys.all(), 'invite', tripId] as const,
  searchPlaces: (searchText: string, lat: string, lng: string) =>
    [...tripKeys.all(), 'places', 'search', searchText, lat, lng] as const,
};

export { tripKeys };
