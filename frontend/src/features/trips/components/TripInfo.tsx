import Stack from '@mui/material/Stack';

import { formatDateTime } from '@/lib/formatDate';

import type { Trip } from '../types';
import TripInfoField from './TripInfoField';
import TripSectionHeading from './TripSectionHeading';

const HEADING_ID = 'trip-info-heading';

interface TripInfoProps {
  trip: Trip;
}

const TripInfo = ({ trip }: TripInfoProps) => (
  <Stack component="section" spacing={3} aria-labelledby={HEADING_ID}>
    <TripSectionHeading
      id={HEADING_ID}
      icon="calendarCheck"
      title="Trip details"
    />
    <Stack component="dl" spacing={4}>
      <TripInfoField label="Trip name" icon="penNib" value={trip.name} />
      <TripInfoField
        label="Target arrival"
        icon="clock"
        value={formatDateTime(trip.arriveBy)}
      />
      <TripInfoField
        label="Final destination"
        icon="locationDot"
        value={trip.destination.name}
        detail={trip.destination.address}
      />
    </Stack>
  </Stack>
);

export default TripInfo;
