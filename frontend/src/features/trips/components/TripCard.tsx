import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Icon } from '@/components/ui/Icon';
import {
  formatDateTime,
  formatRelativeTime,
  isFutureDate,
} from '@/lib/formatDate';

import { FINAL_TRIP_STATUSES } from '../constants';
import { isTripOwner } from '../isTripOwner';
import type { Trip, TripStatus } from '../types';
import TripRouteStats from './TripRouteStats';

interface TripCardProps {
  currentUserId: string;
  trip: Trip;
  onView: (tripId: string) => void;
  onEdit: (tripId: string) => void;
}

const BADGE_CLASS =
  'inline-flex items-center gap-1 rounded-full border px-2 py-0.5';
const BRAND_BADGE_CLASS = `${BADGE_CLASS} border-transparent bg-primary/15 text-primary`;
const MUTED_BADGE_CLASS = `${BADGE_CLASS} border-border bg-background text-muted-foreground`;

const TRIP_STATUS_LABEL: Record<TripStatus, string> = {
  active: 'Live',
  created: 'Upcoming',
  cancelled: 'Cancelled',
  completed: 'Completed',
  expired: 'Expired',
};

const TripCard = ({ currentUserId, trip, onView, onEdit }: TripCardProps) => {
  const isOwner = isTripOwner(currentUserId, trip);
  const isPast = FINAL_TRIP_STATUSES.includes(trip.status);
  // The relative time describes arrival, so show it only when its direction
  // matches the status. Otherwise it contradicts it: "Cancelled • in 6 days"
  // (cancelled early), or "Upcoming • 3 hours ago" (inside the overdue grace window).
  const isArrivalInStatusDirection = isPast !== isFutureDate(trip.arriveBy);
  const relativeTime = isArrivalInStatusDirection
    ? formatRelativeTime(trip.arriveBy)
    : '';
  const statusLabel = TRIP_STATUS_LABEL[trip.status];

  return (
    <Stack
      component="article"
      spacing={3}
      className="rounded-3xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-brand-500"
    >
      <Stack spacing={1}>
        <Stack direction="row" useFlexGap className="flex-wrap gap-1.5">
          <Typography
            variant="badge"
            component="span"
            className={isPast ? MUTED_BADGE_CLASS : BRAND_BADGE_CLASS}
          >
            {relativeTime ? `${statusLabel} • ${relativeTime}` : statusLabel}
          </Typography>
          <Typography
            variant="badge"
            component="span"
            className={isOwner ? BRAND_BADGE_CLASS : MUTED_BADGE_CLASS}
          >
            <Icon name={isOwner ? 'crown' : 'userGroup'} />
            {isOwner ? 'Owner' : 'Participant'}
          </Typography>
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

      <TripRouteStats />

      <Stack direction="row" spacing={2}>
        <Button
          variant="subtle"
          startIcon={<Icon name="eye" />}
          onClick={() => onView(trip.tripId)}
          className="h-10 flex-1 border border-border bg-background hover:bg-accent"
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
            className="h-10 flex-1"
          >
            Edit Trip
          </Button>
        )}
      </Stack>
    </Stack>
  );
};

export default TripCard;
