import { useQuery } from '@tanstack/react-query';

import { getTrip } from '../api';
import { isTripNotFoundError } from '../isTripNotFoundError';
import { tripKeys } from '../queryKeys';

const useTrip = (tripId: string) => {
  const queryResult = useQuery({
    queryKey: tripKeys.detail(tripId),
    queryFn: ({ signal }) => getTrip(tripId, signal),
    // The trip page shows its own retry button, so fail fast instead of
    // auto-retrying.
    retry: false,
    // Refetching "Trip not found" would flash the loading state every time the
    // user comes back to the tab. Reopening the page still refetches it.
    refetchOnWindowFocus: (query) => !isTripNotFoundError(query.state.error),
    refetchOnReconnect: (query) => !isTripNotFoundError(query.state.error),
  });

  return queryResult;
};

export { useTrip };
