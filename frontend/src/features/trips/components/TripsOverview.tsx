import Stack from '@mui/material/Stack';
import { useNavigate } from 'react-router';

import ErrorState from '@/components/ui/ErrorState';
import { tripPath } from '@/lib/routes';

import { TRIP_LIST_VIEW } from '../constants';
import { useTrips } from '../hooks/useTrips';
import { HOME_ORIGIN, type TripPageState } from '../tripPageOrigin';
import LiveTrips from './LiveTrips';
import UpcomingTrips from './UpcomingTrips';

interface TripsOverviewProps {
  currentUserId: string;
}

const TripsOverview = ({ currentUserId }: TripsOverviewProps) => {
  const navigate = useNavigate();
  const active = useTrips(TRIP_LIST_VIEW.ACTIVE);
  const upcoming = useTrips(TRIP_LIST_VIEW.UPCOMING);

  const refetchActiveAndUpcomingTrips = async () => {
    await Promise.all([active.refetch(), upcoming.refetch()]);
  };

  if (active.isLoadingError && upcoming.isLoadingError) {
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

  const openTrip = (tripId: string) => {
    const state: TripPageState = { from: HOME_ORIGIN };

    void navigate(tripPath(tripId), { state });
  };

  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={6}>
      {!active.isPending && (
        <LiveTrips
          trips={liveTrips}
          isLoadingError={active.isLoadingError}
          isRetrying={active.isFetching}
          onRetry={() => void active.refetch()}
        />
      )}
      <UpcomingTrips
        currentUserId={currentUserId}
        trips={upcomingTrips}
        isLoading={upcoming.isPending}
        isLoadingError={upcoming.isLoadingError}
        isRetrying={upcoming.isFetching}
        onRetry={() => void upcoming.refetch()}
        onViewTrip={openTrip}
        onEditTrip={() => undefined}
      />
    </Stack>
  );
};

export default TripsOverview;
