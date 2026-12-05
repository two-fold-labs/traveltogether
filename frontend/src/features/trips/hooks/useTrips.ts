import { useQuery } from '@tanstack/react-query';

import { getTrips } from '../api';
import type { TripListRole, TripListView } from '../constants';
import { tripKeys } from '../queryKeys';

const useTrips = (view?: TripListView, role?: TripListRole) => {
  const queryResult = useQuery({
    queryKey: tripKeys.filteredList(view, role),
    queryFn: ({ signal }) => getTrips(view, role, signal),
    // TripsOverview shows its own retry button, so fail fast instead of auto-retrying.
    retry: false,
  });

  return queryResult;
};

export { useTrips };
