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

interface TripDetailsProps {
  currentUserId: string;
  tripId: string;
}

const TripDetails = ({ currentUserId, tripId }: TripDetailsProps) => {
  const {
    data: trip,
    error,
    isPending,
    isFetching,
    isFetchedAfterMount,
    refetch,
  } = useTrip(tripId);

  // A "not found" cached before this page opened may be out of date, e.g. after
  // joining, so wait for the first refetch instead of showing it
  const isCheckingNotFound =
    trip === null && isFetching && !isFetchedAfterMount;

  if (isPending || isCheckingNotFound) {
    return <TripDetailsSkeleton />;
  }

  if (trip === null && !error) {
    return <TripNotFound tripId={tripId} />;
  }

  if (!trip) {
    return (
      <Stack spacing={4}>
        <TripBackLink />
        <ErrorState
          size="page"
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
