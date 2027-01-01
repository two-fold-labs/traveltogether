import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

import TripBackLink from './TripBackLink';

const TripDetailsSkeleton = () => (
  <Stack spacing={1}>
    <TripBackLink />
    <Stack spacing={5} role="status" aria-label="Loading trip">
      <Skeleton variant="rounded" className="h-16 rounded-2xl" />
      <Skeleton variant="rounded" className="h-64 rounded-2xl" />
      <Skeleton variant="rounded" className="h-32 rounded-2xl" />
    </Stack>
  </Stack>
);

export default TripDetailsSkeleton;
