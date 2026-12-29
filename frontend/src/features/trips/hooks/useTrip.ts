import { useQuery } from '@tanstack/react-query';

import { getTrip } from '../api';
import { tripKeys } from '../queryKeys';

const useTrip = (tripId: string) => {
  const queryResult = useQuery({
    queryKey: tripKeys.detail(tripId),
    queryFn: ({ signal }) => getTrip(tripId, signal),
    // The trip page shows its own retry button, so fail fast instead of
    // auto-retrying.
    retry: false,
  });

  return queryResult;
};

export { useTrip };
