import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router';

import ErrorState from '@/components/ui/ErrorState';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/lib/routes';

import type { Trip } from '../types';
import TripList from './TripList';

const PREVIEW_COUNT = 2;

interface UpcomingTripsProps {
  currentUserId: string;
  trips: Trip[];
  isLoading: boolean;
  isLoadingError: boolean;
  isRetrying: boolean;
  onRetry: () => void;
  onViewTrip: (tripId: string) => void;
  onEditTrip: (tripId: string) => void;
}

const UpcomingTrips = ({
  currentUserId,
  trips,
  isLoading,
  isLoadingError,
  isRetrying,
  onRetry,
  onViewTrip,
  onEditTrip,
}: UpcomingTripsProps) => {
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
        {!isLoading && trips.length > 0 && (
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

      {isLoadingError ? (
        <ErrorState
          title="Can't load your upcoming trips"
          message="Something went wrong while loading your upcoming trips. Try again in a moment."
          onRetry={onRetry}
          isRetrying={isRetrying}
        />
      ) : (
        <TripList
          currentUserId={currentUserId}
          trips={trips}
          isLoading={isLoading}
          previewCount={PREVIEW_COUNT}
          emptyMessage="No upcoming trips yet. Plan one or join with a code."
          onViewTrip={onViewTrip}
          onEditTrip={onEditTrip}
        />
      )}

      {!isLoading && hiddenCount > 0 && (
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
