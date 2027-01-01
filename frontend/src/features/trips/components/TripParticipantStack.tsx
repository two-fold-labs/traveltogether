import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { type TripParticipant } from '../types';

// Includes the "+N" avatar when there are more participants
const MAX_AVATARS = 5;

// The tint is a gradient over the opaque surface color, so overlapping avatars
// don't show through each other
const AVATAR_CLASS =
  'size-7 bg-linear-to-r from-primary/15 to-primary/15 text-xs font-bold text-primary';

interface TripParticipantStackProps {
  participants: TripParticipant[];
  // Opaque border and background classes matching what the stack sits on
  surfaceClassName?: string;
}

const TripParticipantStack = ({
  participants,
  surfaceClassName = 'border-card bg-card',
}: TripParticipantStackProps) => (
  <Stack direction="row" spacing={2} className="items-center">
    <AvatarGroup
      aria-hidden="true"
      max={MAX_AVATARS}
      slotProps={{
        surplus: { className: `${AVATAR_CLASS} ${surfaceClassName}` },
      }}
    >
      {participants.map((participant) => (
        <Avatar
          key={participant.id}
          className={`${AVATAR_CLASS} ${surfaceClassName}`}
        >
          {participant.userName.charAt(0).toUpperCase()}
        </Avatar>
      ))}
    </AvatarGroup>
    <Typography variant="body2" color="text.secondary">
      {participants.length}{' '}
      {participants.length === 1 ? 'participant' : 'participants'}
    </Typography>
  </Stack>
);

export default TripParticipantStack;
