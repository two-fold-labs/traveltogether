import { useMutation, useQueryClient } from '@tanstack/react-query';

import { joinTrip } from '../api';
import { tripKeys } from '../queryKeys';

const useJoinTrip = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: joinTrip,
    onSuccess: async (_data, tripId) => {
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

      // Drop the cached invite so a later visit fetches it fresh and shows
      // "already joined", not a stale join form. Done last, just before the
      // call site opens the trip: if the invite page re-rendered without this
      // data, it would show its loading state
      queryClient.removeQueries({ queryKey: tripKeys.invite(tripId) });
    },
  });

  return mutation;
};

export { useJoinTrip };
