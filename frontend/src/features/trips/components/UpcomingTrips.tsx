import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router';

import ErrorState from '@/components/ui/ErrorState';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/lib/routes';

import { TRIP_LIST_VIEW } from '../constants';
import { useTrips } from '../hooks/useTrips';
import TripList from './TripList';

const PREVIEW_COUNT = 2;

interface UpcomingTripsProps {
  currentUserId: string;
  onViewTrip: (tripId: string) => void;
  onEditTrip: (tripId: string) => void;
}

const UpcomingTrips = ({
  currentUserId,
  onViewTrip,
  onEditTrip,
}: UpcomingTripsProps) => {
  const { data, isPending, isError, refetch, isFetching } = useTrips(
    TRIP_LIST_VIEW.UPCOMING,
  );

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

  // Empty while loading; the upcoming list shows skeletons until data arrives
  const trips = data?.trips ?? [];
  const hiddenCount = trips.length - PREVIEW_COUNT;

  return (
    <Stack component="section" spacing={3}>
      <Stack
        direction="row"
        spacing={2}
        className="items-center justify-between"
      >
        <Typography
          variant="overline"
          component="h3"
          color="text.secondary"
          className="flex items-center gap-1.5"
        >
          <Icon name="suitcaseRolling" className="text-brand-500" />
          Upcoming Trips
        </Typography>
        {!isPending && trips.length > 0 && (
          <Button
            variant="text"
            size="small"
            endIcon={<Icon name="angleRight" />}
            component={Link}
            to={ROUTES.TRIPS}
          >
            See all
          </Button>
        )}
      </Stack>

      <TripList
        currentUserId={currentUserId}
        trips={trips}
        isLoading={isPending}
        previewCount={PREVIEW_COUNT}
        onViewTrip={onViewTrip}
        onEditTrip={onEditTrip}
      />

      {!isPending && hiddenCount > 0 && (
        <Button
          variant="subtle"
          className="h-10 rounded-2xl"
          component={Link}
          to={ROUTES.TRIPS}
        >
          View {hiddenCount} more upcoming trip{hiddenCount === 1 ? '' : 's'}
        </Button>
      )}
    </Stack>
  );
};

export default UpcomingTrips;
