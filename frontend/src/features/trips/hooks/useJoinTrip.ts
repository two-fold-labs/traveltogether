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
    onSuccess: (_data, { tripId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: tripKeys.list(),
          refetchType: 'all',
        }),
        // The user navigates away after joining. Mark the invite stale
        // without refetching so "already joined" doesn't flash on this page
        queryClient.invalidateQueries({
          queryKey: tripKeys.invite(tripId),
          refetchType: 'none',
        }),
      ]),
  });

  return mutation;
};

export { useJoinTrip };
