import Stack from '@mui/material/Stack';

import type { TripParticipant } from '../types';
import TripParticipantRow from './TripParticipantRow';
import TripSectionHeading from './TripSectionHeading';

const HEADING_ID = 'trip-participants-heading';

interface TripParticipantsProps {
  currentUserId: string;
  participants: TripParticipant[];
}

const TripParticipants = ({
  currentUserId,
  participants,
}: TripParticipantsProps) => (
  <Stack component="section" spacing={3} aria-labelledby={HEADING_ID}>
    <TripSectionHeading
      id={HEADING_ID}
      icon="userGroup"
      title="Participants"
      count={participants.length}
    />
    <Stack component="ul" spacing={2}>
      {participants.map((participant) => (
        <TripParticipantRow
          key={participant.id}
          participant={participant}
          isCurrentUser={participant.userId === currentUserId}
        />
      ))}
    </Stack>
  </Stack>
);

export default TripParticipants;
