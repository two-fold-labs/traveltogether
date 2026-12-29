import Alert from '@mui/material/Alert';

import { Icon } from '@/components/ui/Icon';

import type { TripStatus } from '../types';

// Only final statuses have a message; other trips show no banner
const READ_ONLY_MESSAGE: Partial<Record<TripStatus, string>> = {
  completed: 'This trip has ended, so it is read-only.',
  cancelled: 'This trip was cancelled, so it is read-only.',
  expired: 'This trip has expired, so it is read-only.',
};

interface TripReadOnlyBannerProps {
  status: TripStatus;
}

const TripReadOnlyBanner = ({ status }: TripReadOnlyBannerProps) => {
  const message = READ_ONLY_MESSAGE[status];

  if (!message) {
    return null;
  }

  return (
    <Alert
      severity="warning"
      role="status"
      icon={<Icon name="circleInfo" />}
      className="items-center rounded-2xl border border-warning/40"
    >
      {message}
    </Alert>
  );
};

export default TripReadOnlyBanner;
