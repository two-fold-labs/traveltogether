import { useMutation, useQueryClient } from '@tanstack/react-query';

import { joinTrip } from '../api';
import { tripKeys } from '../queryKeys';

const useJoinTrip = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: joinTrip,
    onSuccess: async (_data, tripId) => {
      // Drop the cached invite so a later visit fetches it fresh and shows
      // "already joined", not a stale join form. Removing (unlike
      // invalidating) doesn't notify this page's observer, so nothing
      // flashes before the call site opens the trip
      queryClient.removeQueries({ queryKey: tripKeys.invite(tripId) });

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: tripKeys.list(),
          refetchType: 'all',
        }),
        // The trip page opens next, and may have cached "not found"
        queryClient.invalidateQueries({
          queryKey: tripKeys.detail(tripId),
          refetchType: 'all',
        }),
      ]);
    },
  });

  return mutation;
};

export { useJoinTrip };
