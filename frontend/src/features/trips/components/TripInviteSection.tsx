import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import type { Trip } from '../types';
import TripInviteShare from './TripInviteShare';
import TripSectionHeading from './TripSectionHeading';

const HEADING_ID = 'trip-invite-heading';

interface TripInviteSectionProps {
  trip: Trip;
}

const TripInviteSection = ({ trip }: TripInviteSectionProps) => (
  <Stack component="section" spacing={3} aria-labelledby={HEADING_ID}>
    <TripSectionHeading
      id={HEADING_ID}
      icon="shareNodes"
      title="Invite friends"
    />
    <Box className="rounded-2xl border border-border bg-background p-4">
      <TripInviteShare trip={trip} />
    </Box>
  </Stack>
);

export default TripInviteSection;
