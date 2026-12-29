import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router';

import { joinTripPath } from '@/lib/routes';

import { normalizeTripCode } from '../parseJoinInput';
import TripBackLink from './TripBackLink';

interface TripNotFoundProps {
  tripId: string;
}

// Covers an invalid code, an unknown trip and one the user isn't on: the API
// answers 404 for both of the last two, so the message can't tell them apart.
// The invite page can, so a valid code links there
const TripNotFound = ({ tripId }: TripNotFoundProps) => {
  const tripCode = normalizeTripCode(tripId);

  return (
    <Stack spacing={4}>
      <TripBackLink />
      <Stack spacing={2}>
        <Typography variant="h1" component="h1">
          Trip not found
        </Typography>
        <Typography color="text.secondary">
          This trip doesn&apos;t exist, or you haven&apos;t joined it.{' '}
          {tripCode
            ? 'Open the invite to see if you can join.'
            : 'Check the link, or ask the host for an invite.'}
        </Typography>
      </Stack>
      {tripCode ? (
        // Replaces this page: joining opens the trip at this same URL, so
        // browser Back would otherwise seem to do nothing
        <Button
          variant="contained"
          fullWidth
          className="h-12 rounded-2xl"
          component={Link}
          to={joinTripPath(tripCode)}
          replace
        >
          Open invite
        </Button>
      ) : null}
    </Stack>
  );
};

export default TripNotFound;
