import Stack from '@mui/material/Stack';

import ErrorState from '@/components/ui/ErrorState';

import { FINAL_TRIP_STATUSES } from '../constants';
import { useTrip } from '../hooks/useTrip';
import TripBackLink from './TripBackLink';
import TripDetailsHeader from './TripDetailsHeader';
import TripDetailsSkeleton from './TripDetailsSkeleton';
import TripInfo from './TripInfo';
import TripInviteSection from './TripInviteSection';
import TripNotFound from './TripNotFound';
import TripParticipants from './TripParticipants';
import TripReadOnlyBanner from './TripReadOnlyBanner';

// 404: no such trip, or the user isn't on it. 422: not a valid trip code.
const NOT_FOUND_STATUSES: readonly number[] = [404, 422];

interface TripDetailsProps {
  currentUserId: string;
  tripId: string;
}

const TripDetails = ({ currentUserId, tripId }: TripDetailsProps) => {
  const { data: trip, error, isPending, isFetching, refetch } = useTrip(tripId);

  const isNotFound = !!error && NOT_FOUND_STATUSES.includes(error.status);

  // A cached "not found" may be out of date, e.g. after joining, so wait for
  // the refetch instead of showing it
  if (isPending || (isNotFound && isFetching)) {
    return <TripDetailsSkeleton />;
  }

  // Checked before the cached trip: a refetch can find that it is gone
  if (isNotFound) {
    return <TripNotFound />;
  }

  if (!trip) {
    return (
      <Stack spacing={4}>
        <TripBackLink />
        <ErrorState
          title="Can't load this trip"
          message="Something went wrong while loading this trip. Try again in a moment."
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      </Stack>
    );
  }

  return (
    <Stack spacing={6}>
      <TripDetailsHeader currentUserId={currentUserId} trip={trip} />
      <TripReadOnlyBanner status={trip.status} />
      <TripInfo trip={trip} />
      {!FINAL_TRIP_STATUSES.includes(trip.status) && (
        <TripInviteSection trip={trip} />
      )}
      <TripParticipants
        currentUserId={currentUserId}
        participants={trip.participants}
      />
    </Stack>
  );
};

export default TripDetails;
