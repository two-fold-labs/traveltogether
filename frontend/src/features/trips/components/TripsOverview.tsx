import Stack from '@mui/material/Stack';

import LiveTrips from './LiveTrips';
import UpcomingTrips from './UpcomingTrips';

interface TripsOverviewProps {
  currentUserId: string;
}

const TripsOverview = ({ currentUserId }: TripsOverviewProps) => {
  // TODO(TT-21): open the trip page from onOpen and onViewTrip
  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={6}>
      <LiveTrips />
      <UpcomingTrips
        currentUserId={currentUserId}
        onViewTrip={() => undefined}
        onEditTrip={() => undefined}
      />
    </Stack>
  );
};

export default TripsOverview;
