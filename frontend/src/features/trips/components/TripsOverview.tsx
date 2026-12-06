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

  // Show the error if either list has never loaded. If a background refetch
  // fails, keep showing the trips already in the cache.
  if (
    (active.isError && !active.data) ||
    (upcoming.isError && !upcoming.data)
  ) {
    return (
      <ErrorState
        title="Can't load your trips"
        message="Something went wrong while loading your trips. Try again in a moment."
        onRetry={() => void refetchActiveAndUpcomingTrips()}
        isRetrying={active.isFetching || upcoming.isFetching}
      />
    );
  }

  const isLoading = active.isPending || upcoming.isPending;

  // Empty while loading; the upcoming list shows skeletons until data arrives
  const liveTrips = active.data?.trips ?? [];
  const upcomingTrips = upcoming.data?.trips ?? [];

  // TODO(TT-21): open the trip page from onOpen and onViewTrip
  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={6}>
      {!isLoading && <LiveTrips trips={liveTrips} />}
      <UpcomingTrips
        currentUserId={currentUserId}
        trips={upcomingTrips}
        isLoading={isLoading}
        onViewTrip={() => undefined}
        onEditTrip={() => undefined}
      />
    </Stack>
  );
};

export default TripsOverview;
