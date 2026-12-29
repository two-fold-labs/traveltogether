import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Icon } from '@/components/ui/Icon';
import { formatDateTime } from '@/lib/formatDate';

import { FINAL_TRIP_STATUSES } from '../constants';
import { isTripOwner } from '../isTripOwner';
import { getTripStatusText } from '../tripStatusText';
import { type Trip } from '../types';
import TripBadge from './TripBadge';
import TripParticipantStack from './TripParticipantStack';
import TripRoleBadge from './TripRoleBadge';
import TripRouteStats from './TripRouteStats';

interface TripCardProps {
  currentUserId: string;
  trip: Trip;
  onView: (tripId: string) => void;
  onEdit: (tripId: string) => void;
}

const TripCard = ({ currentUserId, trip, onView, onEdit }: TripCardProps) => {
  const isOwner = isTripOwner(currentUserId, trip);
  const isPast = FINAL_TRIP_STATUSES.includes(trip.status);

  return (
    <Stack
      component="article"
      spacing={3}
      className="relative rounded-3xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-brand-500"
    >
      <Stack spacing={1}>
        <Stack direction="row" useFlexGap className="flex-wrap gap-1.5">
          <TripBadge tone={isPast ? 'muted' : 'brand'}>
            {getTripStatusText(trip)}
          </TripBadge>
          <TripRoleBadge isOwner={isOwner} />
        </Stack>

        <Typography variant="subtitle1" component="h4">
          {trip.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          className="flex min-w-0 items-center gap-1.5"
        >
          <Icon name="locationDot" className="shrink-0" />
          <span className="truncate">{trip.destination.name}</span>
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          className="flex items-center gap-1.5"
        >
          <Icon name="calendarCheck" className="shrink-0" />
          {formatDateTime(trip.arriveBy)}
        </Typography>
      </Stack>

      <TripParticipantStack participants={trip.participants} />

      <TripRouteStats />

      <Stack direction="row" spacing={2}>
        {/* The ::after covers the card, so clicking anywhere on it opens the trip.
            The theme's press scale would shrink it to the button mid-click */}
        <Button
          variant="subtle"
          disableRipple
          startIcon={<Icon name="eye" />}
          onClick={() => onView(trip.tripId)}
          className="static h-10 flex-1 border border-border bg-background after:absolute after:inset-0 after:rounded-3xl hover:bg-accent active:transform-none"
        >
          View
        </Button>
        {/* Past trips can't be edited */}
        {isOwner && !isPast && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<Icon name="penToSquare" />}
            onClick={() => onEdit(trip.tripId)}
            className="relative z-10 h-10 flex-1"
          >
            Edit Trip
          </Button>
        )}
      </Stack>
    </Stack>
  );
};

export default TripCard;
