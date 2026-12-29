import { formatRelativeTime, isFutureDate } from '@/lib/formatDate';

import { FINAL_TRIP_STATUSES } from './constants';
import { type Trip, type TripStatus } from './types';

const TRIP_STATUS_LABEL: Record<TripStatus, string> = {
  active: 'Live',
  created: 'Upcoming',
  cancelled: 'Cancelled',
  completed: 'Completed',
  expired: 'Expired',
};

// "Upcoming • in 3 days", "Completed • 14 days ago", or only the status.
// The relative time describes arrival, so show it only when its direction
// matches the status. Otherwise it contradicts it: "Cancelled • in 6 days"
// (cancelled early), or "Upcoming • 3 hours ago" (inside the overdue grace window).
const getTripStatusText = ({
  status,
  arriveBy,
}: Pick<Trip, 'status' | 'arriveBy'>): string => {
  const label = TRIP_STATUS_LABEL[status];
  const isPast = FINAL_TRIP_STATUSES.includes(status);

  if (isPast === isFutureDate(arriveBy)) {
    return label;
  }

  const relativeTime = formatRelativeTime(arriveBy);

  return relativeTime ? `${label} • ${relativeTime}` : label;
};

export { getTripStatusText };
