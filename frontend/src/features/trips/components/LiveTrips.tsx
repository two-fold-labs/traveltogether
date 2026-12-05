import ErrorState from '@/components/ui/ErrorState';

import { useTrips } from '../hooks/useTrips';
import LiveTripCard from './LiveTripCard';

const LiveTrips = () => {
  const { data, isPending, isError, refetch, isFetching } = useTrips('active');

  // Only when there is nothing to show. If a background refetch fails, keep
  // showing the trips already in the cache.
  if (isError && !data) {
    return (
      <ErrorState
        title="Can't load your trips"
        message="Something went wrong while loading your trips. Try again in a moment."
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  const liveTrips = data?.trips ?? [];

  return liveTrips.map((trip) => (
    <LiveTripCard key={trip.tripId} trip={trip} onOpen={() => undefined} />
  ));
};

export default LiveTrips;
