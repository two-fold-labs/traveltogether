import { useQuery } from '@tanstack/react-query';

import { getTrip } from '../api';
import { isTripNotFoundError } from '../isTripNotFoundError';
import { tripKeys } from '../queryKeys';

// `data` is null when the trip isn't found. As data rather than an error, it
// stays on screen while a background refetch checks again, e.g. after the user
// joins in another tab.
const useTrip = (tripId: string) => {
  const queryResult = useQuery({
    queryKey: tripKeys.detail(tripId),
    queryFn: async ({ signal }) => {
      try {
        return await getTrip(tripId, signal);
      } catch (error) {
        if (isTripNotFoundError(error)) {
          return null;
        }

        throw error;
      }
    },
    // The trip page shows its own retry button, so fail fast instead of
    // auto-retrying.
    retry: false,
  });

  return queryResult;
};

export { useTrip };
