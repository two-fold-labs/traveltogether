import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import TripBackLink from './TripBackLink';

// Covers an invalid code, an unknown trip and one the user isn't on: the API
// answers 404 for both of the last two, so the message can't tell them apart
const TripNotFound = () => (
  <Stack spacing={4}>
    <TripBackLink />
    <Stack spacing={2}>
      <Typography variant="h1" component="h1">
        Trip not found
      </Typography>
      <Typography color="text.secondary">
        This trip doesn&apos;t exist, or you haven&apos;t joined it. Check the
        link, or ask the host for an invite.
      </Typography>
    </Stack>
  </Stack>
);

export default TripNotFound;
