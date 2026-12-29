import Button from '@mui/material/Button';
import { Link, useLocation } from 'react-router';

import { Icon } from '@/components/ui/Icon';

import { getTripBackLink } from '../tripPageOrigin';

// Returns to the page and tab the trip was opened from
const TripBackLink = () => {
  const location = useLocation();
  const { label, to } = getTripBackLink(location.state);

  return (
    <Button
      variant="text"
      size="small"
      startIcon={<Icon name="arrowLeft" />}
      component={Link}
      to={to}
      className="-ml-3 h-10 self-start"
    >
      {label}
    </Button>
  );
};

export default TripBackLink;
