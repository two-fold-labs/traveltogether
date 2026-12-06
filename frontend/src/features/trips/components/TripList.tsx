import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';

import type { Trip } from '../types';
import TripCard from './TripCard';

const DEFAULT_SKELETON_COUNT = 2;

interface TripListProps {
  currentUserId: string;
  trips: Trip[];
  isLoading: boolean;
  // Show only the first N trips; omit to show all
  previewCount?: number;
  emptyMessage?: string;
  onViewTrip: (tripId: string) => void;
  onEditTrip: (tripId: string) => void;
}

const TripList = ({
  currentUserId,
  trips,
  isLoading,
  previewCount,
  emptyMessage = 'No upcoming trips yet. Plan one or join with a code.',
  onViewTrip,
  onEditTrip,
}: TripListProps) => {
  if (isLoading) {
    return Array.from(
      { length: previewCount ?? DEFAULT_SKELETON_COUNT },
      (_, index) => (
        <Skeleton key={index} variant="rounded" className="h-44 rounded-3xl" />
      ),
    );
  }

  if (trips.length === 0) {
    return (
      <Typography
        variant="body2"
        color="text.secondary"
        className="rounded-3xl border-2 border-dashed border-border p-6 text-center"
      >
        {emptyMessage}
      </Typography>
    );
  }

  return trips
    .slice(0, previewCount)
    .map((trip) => (
      <TripCard
        currentUserId={currentUserId}
        key={trip.tripId}
        trip={trip}
        onView={onViewTrip}
        onEdit={onEditTrip}
      />
    ));
};

export default TripList;
