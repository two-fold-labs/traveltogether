import { useMutation, useQueryClient } from '@tanstack/react-query';

import { ApiError } from '@/lib/apiError';

import { getPlaceDetails, joinTrip } from '../api';
import { tripKeys } from '../queryKeys';

const NOT_FOUND_STATUS = 404;
const UNPROCESSABLE_STATUS = 422;
const PLACE_NOT_FOUND_CODE = 'PLACE_NOT_FOUND';

interface JoinTripVariables {
  tripId: string;
  placeId: string;
}

const useJoinTrip = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ tripId, placeId }: JoinTripVariables) => {
      const place = await getPlaceDetails(placeId).catch((error: unknown) => {
        // A 404 here means the place is gone, not the invite. Re-map it so
        // only a 404 from joinTrip is treated as "invite unavailable"
        if (error instanceof ApiError && error.status === NOT_FOUND_STATUS) {
          throw new ApiError({
            status: UNPROCESSABLE_STATUS,
            code: PLACE_NOT_FOUND_CODE,
            message:
              'We could not find that starting point. Pick another one and try again.',
          });
        }

        throw error;
      });

      return joinTrip(tripId, {
        sourceLocation: {
          name: place.name,
          address: place.address,
          lat: place.lat,
          lng: place.lng,
        },
      });
    },
    onSuccess: async (_data, { tripId }) => {
      // Drop the cached invite so a later visit fetches it fresh and shows
      // "already joined", not a stale join form. Removing (unlike
      // invalidating) doesn't notify this page's observer, so nothing
      // flashes before the call site navigates home
      queryClient.removeQueries({ queryKey: tripKeys.invite(tripId) });

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: tripKeys.list(),
          refetchType: 'all',
        }),
        queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) }),
      ]);
    },
  });

  return mutation;
};

export { useJoinTrip };
