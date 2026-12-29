import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { isTripOwner } from '../isTripOwner';
import { getTripStatusText } from '../tripStatusText';
import type { Trip } from '../types';
import TripBackLink from './TripBackLink';
import TripRoleBadge from './TripRoleBadge';

interface TripDetailsHeaderProps {
  currentUserId: string;
  trip: Trip;
}

const TripDetailsHeader = ({ currentUserId, trip }: TripDetailsHeaderProps) => {
  const isOwner = isTripOwner(currentUserId, trip);
  const owner = trip.participants.find((participant) => participant.isOwner);
  const hostText = !isOwner && owner ? ` • Hosted by ${owner.userName}` : '';

  return (
    <Stack spacing={1} className="border-b border-border pb-3">
      <Stack direction="row" className="items-center justify-between">
        <TripBackLink />
        <TripRoleBadge isOwner={isOwner} />
      </Stack>
      <Typography variant="h1" component="h1" className="wrap-anywhere">
        {trip.name}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        className="wrap-anywhere"
      >
        {getTripStatusText(trip)}
        {hostText}
      </Typography>
    </Stack>
  );
};

export default TripDetailsHeader;
