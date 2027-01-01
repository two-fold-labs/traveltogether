import Stack from '@mui/material/Stack';

import ErrorState from '@/components/ui/ErrorState';

import { type Trip } from '../types';
import LiveTripCard from './LiveTripCard';

interface LiveTripsProps {
  trips: Trip[];
  isLoadingError: boolean;
  isRetrying: boolean;
  onRetry: () => void;
}

const LiveTrips = ({
  trips,
  isLoadingError,
  isRetrying,
  onRetry,
}: LiveTripsProps) => {
  if (isLoadingError) {
    return (
      <ErrorState
        title="Can't load your live trips"
        message="Something went wrong while loading your live trips. Try again in a moment."
        onRetry={onRetry}
        isRetrying={isRetrying}
      />
    );
  }

  if (trips.length === 0) {
    return null;
  }

  // onOpen stays unwired until the live trip view exists (Live location sharing)
  return (
    <Stack spacing={3}>
      {trips.map((trip) => (
        <LiveTripCard key={trip.tripId} trip={trip} onOpen={() => undefined} />
      ))}
    </Stack>
  );
};

export default LiveTrips;
