import Button from '@mui/material/Button';
import { Link } from 'react-router';

import { tripPath } from '@/lib/routes';

import InviteMessage from './InviteMessage';

interface InviteAlreadyJoinedProps {
  tripId: string;
  tripName: string;
}

const InviteAlreadyJoined = ({
  tripId,
  tripName,
}: InviteAlreadyJoinedProps) => (
  <InviteMessage
    title="You're already on this trip"
    action={
      // Replaces the invite, so browser Back doesn't return to it
      <Button
        variant="contained"
        fullWidth
        size="large"
        component={Link}
        to={tripPath(tripId)}
        replace
      >
        Open trip
      </Button>
    }
  >
    {tripName} is already on your list.
  </InviteMessage>
);

export default InviteAlreadyJoined;
