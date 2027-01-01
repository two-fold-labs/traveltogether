import Alert from '@mui/material/Alert';

import { Icon } from '@/components/ui/Icon';

import { type FinalTripStatus } from '../constants';
import { isFinalTripStatus } from '../isFinalTripStatus';
import { type TripStatus } from '../types';

const READ_ONLY_MESSAGE: Record<FinalTripStatus, string> = {
  completed: 'This trip has ended.',
  cancelled: 'This trip was cancelled.',
  expired: 'This trip has expired.',
};

interface TripReadOnlyBannerProps {
  status: TripStatus;
}

const TripReadOnlyBanner = ({ status }: TripReadOnlyBannerProps) => {
  if (!isFinalTripStatus(status)) {
    return null;
  }

  return (
    <Alert
      severity="warning"
      role="status"
      icon={<Icon name="circleInfo" />}
      className="items-center rounded-2xl border border-warning/40"
    >
      {READ_ONLY_MESSAGE[status]}
    </Alert>
  );
};

export default TripReadOnlyBanner;
