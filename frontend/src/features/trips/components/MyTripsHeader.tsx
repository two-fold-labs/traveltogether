import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router';

import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/lib/routes';

const MyTripsHeader = () => (
  <Stack
    direction="row"
    spacing={2}
    className="items-end justify-between border-b border-border pb-3"
  >
    <Stack spacing={1} className="items-start">
      <Button
        variant="text"
        size="small"
        startIcon={<Icon name="arrowLeft" />}
        component={Link}
        to={ROUTES.HOME}
        className="-ml-3"
      >
        Home
      </Button>
      <Typography variant="h1" component="h2">
        My Trips
      </Typography>
    </Stack>
  </Stack>
);

export default MyTripsHeader;
