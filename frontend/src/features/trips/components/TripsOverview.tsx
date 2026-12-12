import Stack from '@mui/material/Stack';

import ErrorState from '@/components/ui/ErrorState';

import { TRIP_LIST_VIEW } from '../constants';
import { useTrips } from '../hooks/useTrips';
import LiveTrips from './LiveTrips';
import UpcomingTrips from './UpcomingTrips';

interface TripsOverviewProps {
  currentUserId: string;
}

const TripsOverview = ({ currentUserId }: TripsOverviewProps) => {
  const active = useTrips(TRIP_LIST_VIEW.ACTIVE);
  const upcoming = useTrips(TRIP_LIST_VIEW.UPCOMING);

  const refetchActiveAndUpcomingTrips = async () => {
    await Promise.all([active.refetch(), upcoming.refetch()]);
  };

  // A list "failed" only if it has never loaded. If a background refetch
  // fails, keep showing the trips already in the cache.
  const isActiveFailed = active.isError && !active.data;
  const isUpcomingFailed = upcoming.isError && !upcoming.data;

  if (isActiveFailed && isUpcomingFailed) {
    return (
      <ErrorState
        title="Can't load your trips"
        message="Something went wrong while loading your trips. Try again in a moment."
        onRetry={() => void refetchActiveAndUpcomingTrips()}
        isRetrying={active.isFetching || upcoming.isFetching}
      />
    );
  }

  // Per section, so retrying one list doesn't hide the other's trips.
  // Live trips have no skeleton, so that section stays hidden while loading.
  const liveTrips = active.data?.trips ?? [];
  const upcomingTrips = upcoming.data?.trips ?? [];

  // TODO(TT-21): open the trip page from onOpen and onViewTrip
  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={6}>
      {!active.isPending && (
        <LiveTrips
          trips={liveTrips}
          isError={isActiveFailed}
          isRetrying={active.isFetching}
          onRetry={() => void active.refetch()}
        />
      )}
      <UpcomingTrips
        currentUserId={currentUserId}
        trips={upcomingTrips}
        isLoading={upcoming.isPending}
        isError={isUpcomingFailed}
        isRetrying={upcoming.isFetching}
        onRetry={() => void upcoming.refetch()}
        onViewTrip={() => undefined}
        onEditTrip={() => undefined}
      />
    </Stack>
  );
};

export default TripsOverview;
