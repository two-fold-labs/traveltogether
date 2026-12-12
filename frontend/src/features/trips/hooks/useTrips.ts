import { useQuery } from '@tanstack/react-query';

import { getTrips } from '../api';
import {
  TRIP_LIST_ROLE,
  type TripListRole,
  type TripListView,
} from '../constants';
import { tripKeys } from '../queryKeys';

const useTrips = (
  view?: TripListView,
  role: TripListRole = TRIP_LIST_ROLE.ALL,
) => {
  const queryResult = useQuery({
    queryKey: tripKeys.filteredList(view, role),
    queryFn: ({ signal }) => getTrips(view, role, signal),
    // The pages using this hook show their own retry button, so fail fast
    // instead of auto-retrying.
    retry: false,
  });

  return queryResult;
};

export { useTrips };
