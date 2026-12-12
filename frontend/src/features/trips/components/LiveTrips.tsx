import ErrorState from '@/components/ui/ErrorState';

import type { Trip } from '../types';
import LiveTripCard from './LiveTripCard';

interface LiveTripsProps {
  trips: Trip[];
  isError: boolean;
  isRetrying: boolean;
  onRetry: () => void;
}

const LiveTrips = ({ trips, isError, isRetrying, onRetry }: LiveTripsProps) => {
  if (isError) {
    return (
      <ErrorState
        title="Can't load your live trips"
        message="Something went wrong while loading your live trips. Try again in a moment."
        onRetry={onRetry}
        isRetrying={isRetrying}
      />
    );
  }

  return trips.map((trip) => (
    <LiveTripCard key={trip.tripId} trip={trip} onOpen={() => undefined} />
  ));
};

export default LiveTrips;
