import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { type TripParticipant } from '../types';
import TripRoleBadge from './TripRoleBadge';

interface TripParticipantRowProps {
  participant: TripParticipant;
  isCurrentUser: boolean;
}

const TripParticipantRow = ({
  participant,
  isCurrentUser,
}: TripParticipantRowProps) => (
  <Stack
    component="li"
    direction="row"
    spacing={3}
    className="items-center rounded-2xl border border-border bg-card p-2.5"
  >
    <Avatar
      aria-hidden="true"
      className="size-8 bg-primary/15 text-xs font-bold text-primary"
    >
      {participant.userName.charAt(0).toUpperCase()}
    </Avatar>
    <Typography
      variant="body2"
      component="span"
      className="min-w-0 flex-1 font-semibold wrap-anywhere"
    >
      {participant.userName}
      {isCurrentUser && ' (You)'}
    </Typography>
    {participant.isOwner && <TripRoleBadge isOwner />}
  </Stack>
);

export default TripParticipantRow;
